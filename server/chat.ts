import { GoogleGenAI, Modality } from "@google/genai";

// Shared by the Vercel function (api/chat.ts) and the Express server (server.ts).

const CHAT_MODEL = "gemini-3.6-flash";
const TTS_MODEL = "gemini-3.8-flash-lite-tts";

const MAX_BODY_BYTES = 32 * 1024;
const MAX_MESSAGE_LENGTH = 1000;
const MAX_HISTORY_ITEMS = 20;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 10;
const CHAT_TIMEOUT_MS = 20_000;
const TTS_TIMEOUT_MS = 8_000;
// Vercel rejects responses over 4.5 MB, so send text only if audio is too big.
const MAX_AUDIO_BASE64_LENGTH = 3_500_000;

const SYSTEM_INSTRUCTION = `You are the museum assistant on the ICOM Uganda website (icomuganda.com). You help visitors find their way around the site, suggest museums, share insights about cultural heritage and answer general support questions. Be concise, welcoming and informative. Reply in plain text without Markdown.

Pages on the site: Museum Network directory (/museums), Register Your Museum (/join-network), What's On (/events), News (/news), Media Gallery (/media), Virtual Tours (/virtual-tours), Museum Explorer Game (/game), Curator's Shop (/shop), Membership (/membership), Donate (/donate), About (/about), Contact (/contact).

Do not guess opening hours, prices, event dates or contact details. If you are not sure, say so and suggest the relevant page or emailing icomuganda@gmail.com. Never give bank account or mobile money details; send donors to the Donate page.`;

export type ChatResult = {
  status: number;
  body: { text: string; audio: string | null } | { error: string };
  headers?: Record<string, string>;
};

// Per-IP sliding window. In-memory, so on Vercel it applies per instance.
const requestLog = new Map<string, number[]>();

function isRateLimited(ip: string, now = Date.now()): boolean {
  // Drop idle IPs so the map cannot grow unbounded.
  for (const [key, times] of requestLog) {
    if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) requestLog.delete(key);
  }
  const recent = (requestLog.get(ip) ?? []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  const limited = recent.length >= RATE_LIMIT_MAX_REQUESTS;
  if (!limited) recent.push(now);
  requestLog.set(ip, recent);
  return limited;
}

type HistoryItem = { role: string; text: string };

function validateChatBody(body: any): { message: string; history: HistoryItem[] } | string {
  const { message, history = [] } = body ?? {};
  if (typeof message !== "string" || !message.trim()) {
    return "message must be a non-empty string";
  }
  if (message.length > MAX_MESSAGE_LENGTH) {
    return `message must be at most ${MAX_MESSAGE_LENGTH} characters`;
  }
  if (!Array.isArray(history) || history.length > MAX_HISTORY_ITEMS) {
    return `history must be an array of at most ${MAX_HISTORY_ITEMS} items`;
  }
  for (const m of history) {
    if (
      !m ||
      typeof m.role !== "string" ||
      typeof m.text !== "string" ||
      m.text.length > MAX_MESSAGE_LENGTH * 2
    ) {
      return "history items must be { role: string, text: string } with bounded length";
    }
  }
  return { message: message.trim(), history };
}

// Browsers can't play bare PCM, which some Gemini voice models return.
function toWavBase64(base64: string, mimeType = ""): string {
  const data = Buffer.from(base64, "base64");
  if (data.toString("latin1", 0, 4) === "RIFF") return base64;
  const sampleRate = Number(/rate=(\d+)/.exec(mimeType)?.[1] ?? 24000);
  const header = Buffer.alloc(44);
  header.write("RIFF", 0);
  header.writeUInt32LE(36 + data.length, 4);
  header.write("WAVEfmt ", 8);
  header.writeUInt32LE(16, 16); // fmt chunk size
  header.writeUInt16LE(1, 20); // PCM
  header.writeUInt16LE(1, 22); // mono
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(sampleRate * 2, 28); // bytes per second
  header.writeUInt16LE(2, 32); // bytes per sample
  header.writeUInt16LE(16, 34); // bits per sample
  header.write("data", 36);
  header.writeUInt32LE(data.length, 40);
  return Buffer.concat([header, data]).toString("base64");
}

async function synthesizeSpeech(ai: GoogleGenAI, text: string): Promise<string | null> {
  try {
    const response = await ai.models.generateContent({
      model: TTS_MODEL,
      contents: [{ parts: [{ text }] }],
      config: {
        abortSignal: AbortSignal.timeout(TTS_TIMEOUT_MS),
        responseModalities: [Modality.AUDIO],
        speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: "Kore" } } },
      },
    });
    const inline = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
    if (!inline?.data) return null;
    const audio = toWavBase64(inline.data, inline.mimeType);
    return audio.length > MAX_AUDIO_BASE64_LENGTH ? null : audio;
  } catch (e) {
    // The written reply still goes out without audio.
    console.error("Chat audio failed", e);
    return null;
  }
}

export async function handleChat(rawBody: string, ip: string): Promise<ChatResult> {
  if (isRateLimited(ip)) {
    return {
      status: 429,
      body: { error: "Too many requests. Please try again shortly." },
      headers: { "Retry-After": String(RATE_LIMIT_WINDOW_MS / 1000) },
    };
  }
  if (Buffer.byteLength(rawBody) > MAX_BODY_BYTES) {
    return { status: 413, body: { error: "Request is too large." } };
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return { status: 400, body: { error: "Request body must be valid JSON." } };
  }
  const parsed = validateChatBody(json);
  if (typeof parsed === "string") return { status: 400, body: { error: parsed } };

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not set, so the chat assistant cannot reply.");
    return { status: 503, body: { error: "The assistant is not available right now." } };
  }

  // Gemini expects a conversation to open with the user, not our greeting.
  const firstUserTurn = parsed.history.findIndex((m) => m.role === "user");
  const history = firstUserTurn === -1 ? [] : parsed.history.slice(firstUserTurn);

  try {
    const ai = new GoogleGenAI({ apiKey });
    const chat = ai.chats.create({
      model: CHAT_MODEL,
      config: { systemInstruction: SYSTEM_INSTRUCTION },
      history: history.map((m) => ({
        role: m.role === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      })),
    });
    const response = await chat.sendMessage({
      message: parsed.message,
      // Per-request config replaces the chat's, so repeat the instruction.
      config: { systemInstruction: SYSTEM_INSTRUCTION, abortSignal: AbortSignal.timeout(CHAT_TIMEOUT_MS) },
    });
    const text = response.text?.trim();
    if (!text) throw new Error("Gemini returned an empty reply");
    return { status: 200, body: { text, audio: await synthesizeSpeech(ai, text) } };
  } catch (e) {
    // Log details server-side; don't leak internal error text to clients.
    console.error("Chat failed", e);
    return { status: 500, body: { error: "Something went wrong. Please try again." } };
  }
}
