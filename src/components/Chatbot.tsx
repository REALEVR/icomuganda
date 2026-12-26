import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send, Volume2, Loader2, Bot, User } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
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
    { role: "model", text: "Hello! I'm the ICOM Uganda museum guide. Ask me a question, or pick one below." }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const aiAvailableRef = useRef(true); // until the server says otherwise
  const lastMuseumIdRef = useRef<GuideAnswer["museumId"]>(undefined);

  // Auto-scroll
  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [chatHistory, isOpen]);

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

  return (
    <>
      {/* Floating Button */}
      <motion.button
        className="fixed bottom-6 right-6 z-50 p-4 bg-earth-dark text-white rounded-full shadow-lg hover:bg-earth-accent hover:scale-105 transition-all text-sm font-bold uppercase tracking-widest flex items-center gap-2"
        onClick={() => setIsOpen(true)}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        whileTap={{ scale: 0.9 }}
      >
        <MessageCircle className="w-6 h-6" /> Assistant
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 w-96 max-w-[calc(100vw-48px)] h-[500px] max-h-[70vh] bg-white rounded-3xl shadow-2xl border border-earth-dark/10 flex flex-col z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-earth-dark p-4 flex justify-between items-center text-white">
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-full backdrop-blur-md">
                  <Bot className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold tracking-widest uppercase text-sm">Museum Guide</h3>
                  <p className="text-xs text-white/70">Quick answers about our museums</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                aria-label="Close chat"
                className="text-white/80 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Messages */}
            <div role="log" aria-label="Chat messages" className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone/30">
              {chatHistory.map((msg, i) => (
                <div 
                  key={i} 
                  className={cn(
                    "flex gap-3 max-w-[85%]",
                    msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  )}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-full flex shrink-0 items-center justify-center",
                    msg.role === "user" ? "bg-earth-accent text-white" : "bg-earth-dark text-white"
                  )}>
                    {msg.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                  
                  <div className={cn(
                    "p-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap flex flex-col gap-2 shadow-sm",
                    msg.role === "user" 
                      ? "bg-earth-dark text-white rounded-tr-sm" 
                      : "bg-white text-earth-dark border border-stone rounded-tl-sm"
                  )}>
                    <span>{msg.text}</span>
                    {msg.links && (
                      <div className="flex flex-wrap gap-2 pt-1">
                        {msg.links.map((link) => {
                          const className = "rounded-full bg-stone px-3 py-1.5 text-xs font-semibold text-earth-dark hover:bg-earth-dark hover:text-white transition-colors";
                          return link.href.startsWith("/") ? (
                            <Link key={link.href} to={link.href} onClick={handleLinkClick} className={className}>{link.label}</Link>
                          ) : (
                            <a
                              key={link.href}
                              href={link.href}
                              {...(link.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                              className={className}
                            >
                              {link.label}
                            </a>
                          );
                        })}
                      </div>
                    )}
                    {msg.audio && (
                      <button 
                        onClick={() => playAudioBase64(msg.audio!)}
                        className="self-start text-earth-accent hover:text-earth-dark transition-colors"
                        title="Play audio"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
              
              {chatHistory.length === 1 && (
                <div className="flex flex-wrap gap-2 pl-11">
                  {GUIDE_SUGGESTIONS.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => ask(question)}
                      className="rounded-full border border-earth-dark/20 bg-white px-3 py-2 text-left text-xs font-semibold text-earth-dark hover:bg-earth-dark hover:text-white transition-colors"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              )}

              {isLoading && (
                <div className="flex gap-3 max-w-[85%] mr-auto">
                  <div className="w-8 h-8 rounded-full flex shrink-0 items-center justify-center bg-earth-dark text-white">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="p-4 rounded-2xl bg-white text-earth-dark border border-stone rounded-tl-sm shadow-sm flex items-center justify-center w-max">
                    <Loader2 className="w-4 h-4 animate-spin text-earth-accent" />
                  </div>
                </div>
              )}
              
              <div ref={endOfMessagesRef} />
            </div>

            {/* Input Form */}
            <div className="p-4 bg-white border-t border-earth-dark/10">
              <form 
                onSubmit={handleSubmit}
                className="flex items-center gap-2"
              >
                <input 
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Ask a question..."
                  aria-label="Your question"
                  maxLength={1000}
                  className="flex-1 bg-stone rounded-full px-4 py-3 text-sm text-earth-dark border-none focus:ring-2 focus:ring-earth-dark/20 outline-none"
                  disabled={isLoading}
                />
                <button
                  type="submit"
                  aria-label="Send"
                  disabled={!message.trim() || isLoading}
                  className="bg-earth-dark text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-earth-accent transition-colors disabled:opacity-50 disabled:hover:bg-earth-dark shrink-0 shadow-sm"
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
