import { handleChat } from "../server/chat.js";

export async function POST(request: Request): Promise<Response> {
  // Vercel sets this header itself, so visitors can't spoof it.
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  const { status, body, headers } = await handleChat(await request.text(), ip);
  return Response.json(body, { status, headers });
}
