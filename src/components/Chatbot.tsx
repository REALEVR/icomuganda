import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, Send, Volume2, X } from "lucide-react";
import { Link } from "react-router-dom";
import { cn } from "@/src/lib/utils";
import { answerFromGuide, GUIDE_SUGGESTIONS, GuideAnswer, GuideLink } from "../lib/guideAnswers";

interface ChatMessage {
  role: "user" | "model";
  text: string;
  audio?: string; // base64
  links?: GuideLink[];
}

export function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    { role: "model", text: "Hello! Ask me about museums, opening hours, tours or joining ICOM, or pick a question below." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const aiAvailableRef = useRef(true); // until the server says otherwise
  const lastMuseumIdRef = useRef<GuideAnswer["museumId"]>(undefined);

  // Keep the newest message in view, scrolling the chat and never the page.
  useEffect(() => {
    const log = endOfMessagesRef.current?.parentElement;
    log?.scrollTo({ top: log.scrollHeight, behavior: "smooth" });
  }, [chatHistory, isLoading, isOpen]);

  // Move keyboard focus into the chat, and back to its button afterwards.
  useEffect(() => {
    if (isOpen) inputRef.current?.focus({ preventScroll: true });
    else if (wasOpenRef.current) openButtonRef.current?.focus({ preventScroll: true });
    wasOpenRef.current = isOpen;
  }, [isOpen]);

  const close = () => setIsOpen(false);

  /** AI reply, or null when the prepared answers should be used instead. */
  const fetchAiReply = async (userMessage: string): Promise<ChatMessage | null> => {
    if (!aiAvailableRef.current) return null;
    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        // send recent history context
        body: JSON.stringify({
          message: userMessage,
          history: chatHistory.slice(-5).map(m => ({ role: m.role, text: m.text.slice(0, 2000) }))
        }),
        signal: AbortSignal.timeout(30_000)
      });
      const data = await response.json();
      if (data.aiAvailable === false) aiAvailableRef.current = false;
      return data.text ? { role: "model", text: data.text, audio: data.audio } : null;
    } catch (err) {
      console.warn("AI reply unavailable, using prepared answers", err);
      return null;
    }
  };

  const ask = async (question: string) => {
    const userMessage = question.trim();
    if (!userMessage || isLoading) return;

    setMessage("");
    setChatHistory(prev => [...prev, { role: "user", text: userMessage }]);
    setIsLoading(true);

    let reply = await fetchAiReply(userMessage);
    if (!reply) {
      const answer = answerFromGuide(userMessage, lastMuseumIdRef.current);
      lastMuseumIdRef.current = answer.museumId;
      reply = { role: "model", text: answer.text, links: answer.links };
    }
    setChatHistory(prev => [...prev, reply]);
    setIsLoading(false);

    // Auto-play audio if generated
    if (reply.audio) playAudioBase64(reply.audio);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    ask(message);
  };

  // Show the page the visitor chose, from the top.
  const handleLinkClick = () => {
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const playAudioBase64 = (base64Str: string) => {
    try {
      const audioUrl = `data:audio/wav;base64,${base64Str}`;
      const audio = new window.Audio(audioUrl);
      // Browsers may block autoplay; the speaker button still works.
      audio.play().catch((e) => console.warn("Audio playback blocked", e));
    } catch(e) {
      console.error("Audio playback error", e);
    }
  };

  const linkClass = "inline-flex min-h-10 items-center rounded-md border border-icom px-3 text-[0.9375rem] font-semibold text-icom hover:bg-icom hover:text-white";

  if (!isOpen) {
    return (
      <button
        ref={openButtonRef}
        type="button"
        onClick={() => setIsOpen(true)}
        aria-haspopup="dialog"
        className="fixed right-4 bottom-4 z-30 inline-flex size-13 items-center justify-center gap-2 rounded-full border border-white/25 bg-ink font-semibold text-white shadow-lg hover:bg-icom sm:size-auto sm:min-h-12 sm:rounded-md sm:px-4"
      >
        <MessageCircle aria-hidden="true" className="size-5" />
        <span className="max-sm:sr-only">Ask us</span>
      </button>
    );
  }

  return (
    <section
      role="dialog"
      aria-label="Museum guide"
      onKeyDown={(e) => e.key === "Escape" && close()}
      className="fixed inset-x-0 bottom-0 z-50 flex h-[min(38rem,85dvh)] flex-col overflow-hidden rounded-t-md border border-line bg-white shadow-2xl sm:right-4 sm:bottom-4 sm:left-auto sm:w-[25rem] sm:rounded-md"
    >
      <header className="on-dark flex items-center justify-between bg-loom py-2 pr-2 pl-5 text-white">
        <h2 className="display display-sm">Museum guide</h2>
        <button type="button" onClick={close} aria-label="Close chat" className="flex size-12 items-center justify-center rounded-md hover:bg-white/10">
          <X aria-hidden="true" className="size-5" />
        </button>
      </header>

      <div role="log" aria-label="Chat messages" tabIndex={0} className="flex-1 space-y-4 overflow-y-auto overscroll-contain p-4 text-base leading-normal">
        {chatHistory.map((msg, i) => (
          <div key={i} className={cn("w-fit max-w-[88%] rounded-md px-4 py-3 whitespace-pre-wrap", msg.role === "user" ? "ml-auto bg-icom text-white" : "bg-wall")}>
            <span className="break-words">{msg.text}</span>
            {msg.links && (
              <div className="mt-3 flex flex-wrap gap-2 bg-wall">
                {msg.links.map((link) =>
                  link.href.startsWith("/") ? (
                    <Link key={link.href} to={link.href} onClick={handleLinkClick} className={linkClass}>{link.label}</Link>
                  ) : (
                    <a key={link.href} href={link.href} {...(link.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })} className={linkClass}>{link.label}</a>
                  ),
                )}
              </div>
            )}
            {msg.audio && (
              <button type="button" onClick={() => playAudioBase64(msg.audio!)} aria-label="Play this answer aloud" className="mt-1 flex size-11 items-center justify-center text-icom">
                <Volume2 aria-hidden="true" className="size-5" />
              </button>
            )}
          </div>
        ))}
        {chatHistory.length === 1 && (
          <div className="flex flex-wrap gap-2">
            {GUIDE_SUGGESTIONS.map((question) => <button key={question} type="button" onClick={() => ask(question)} className={cn(linkClass, "py-2 text-left")}>{question}</button>)}
          </div>
        )}
        {isLoading && <p className="w-fit rounded-md bg-wall px-4 py-3 text-slate">Looking that up</p>}
        <div ref={endOfMessagesRef} />
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 border-t border-line p-3">
        <input ref={inputRef} type="text" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Ask about hours, tours, joining" aria-label="Your question" maxLength={1000} className="field min-w-0 flex-1" />
        <button type="submit" aria-label="Send" disabled={!message.trim() || isLoading} className="btn btn-primary w-12 px-0 disabled:opacity-60"><Send aria-hidden="true" className="size-5" /></button>
      </form>
    </section>
  );
}
