"use client";

import { useEffect, useState } from "react";
import { MessageSquare, Send, Sparkles, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const replies: Record<string, string> = {
  health:
    "For health insurance, we can help compare individual, family floater, and senior citizen plans. Would you like a free consultation?",
  vehicle:
    "We assist with car, bike, and commercial vehicle insurance renewals and claim support. Share your vehicle type to begin.",
  claim:
    "Our claim process: Consultation → Documents → Submission → Settlement support. Call or WhatsApp to start.",
  passport:
    "We provide new passport, renewal, Tatkal guidance, and appointment assistance. Bring ID and address proof.",
  loan:
    "We offer loan advisory and EMI planning for personal, home, education, and business loans.",
  default:
    "Thanks for your message. Our AI assistant can guide you on insurance, claims, passport, PAN, and loans. For personalised advice, call +91 62381 55582 or WhatsApp us.",
};

function getReply(input: string) {
  const text = input.toLowerCase();
  if (text.includes("health")) return replies.health;
  if (text.includes("car") || text.includes("bike") || text.includes("vehicle"))
    return replies.vehicle;
  if (text.includes("claim")) return replies.claim;
  if (text.includes("passport")) return replies.passport;
  if (text.includes("loan") || text.includes("emi")) return replies.loan;
  return replies.default;
}

export function AiAssistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "bot" | "user"; text: string }[]>([
    {
      role: "bot",
      text: "Hello! I’m the Nirmalyam Insurance assistant. Ask about health, vehicle, life insurance, claims, passport, PAN, or loans.",
    },
  ]);

  useEffect(() => {
    if (!open) return;
  }, [open]);

  const send = () => {
    if (!input.trim()) return;
    const userMsg = input.trim();
    setMessages((m) => [...m, { role: "user", text: userMsg }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: getReply(userMsg) }]);
    }, 450);
  };

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-6 z-50 flex h-12 items-center gap-2 rounded-full bg-primary px-4 text-sm font-semibold text-white shadow-xl shadow-primary/30"
        aria-label="Open AI assistant"
      >
        <Sparkles className="h-4 w-4 text-accent" />
        AI Help
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed bottom-24 right-6 z-50 flex h-[420px] w-[min(100vw-2rem,360px)] flex-col overflow-hidden rounded-2xl border border-border bg-background shadow-2xl"
          >
            <div className="flex items-center justify-between bg-primary px-4 py-3 text-white">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4" />
                <span className="text-sm font-semibold">AI Insurance Assistant</span>
              </div>
              <button onClick={() => setOpen(false)} aria-label="Close assistant">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto p-4">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[85%] rounded-2xl px-3 py-2 text-sm ${
                    m.role === "bot"
                      ? "bg-surface text-foreground"
                      : "ml-auto bg-secondary text-white"
                  }`}
                >
                  {m.text}
                </div>
              ))}
            </div>
            <div className="flex gap-2 border-t border-border p-3">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="Ask about insurance..."
                className="flex-1 rounded-xl border border-border bg-surface px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-secondary"
              />
              <button
                onClick={send}
                className="rounded-xl bg-primary p-2 text-white"
                aria-label="Send"
              >
                <Send className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
