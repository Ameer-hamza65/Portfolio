"use client";

import { useEffect, useRef, useState } from "react";
import { X, MessageSquare, Send, Sparkles, Bot } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Small helper to render simple markdown-like text coming from the agent.
function FormattedText({ text }: { text: string }) {
  const lines = text.split(/\r?\n/);
  const content: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "") {
      i++;
      continue;
    }

    // Check for bullet list item (- or * or •)
    const bulletMatch = line.match(/^\s*[-*•]\s+(.*)/);
    if (bulletMatch) {
      const items: string[] = [bulletMatch[1]];
      i++;
      while (i < lines.length) {
        const nextLine = lines[i];
        if (nextLine.trim() === "") {
          let j = i + 1;
          while (j < lines.length && lines[j].trim() === "") {
            j++;
          }
          if (j < lines.length && lines[j].match(/^\s*[-*•]\s+/)) {
            i = j;
            const nextMatch = lines[i].match(/^\s*[-*•]\s+(.*)/);
            if (nextMatch) items.push(nextMatch[1]);
            i++;
          } else {
            break;
          }
        } else {
          const nextMatch = nextLine.match(/^\s*[-*•]\s+(.*)/);
          if (nextMatch) {
            items.push(nextMatch[1]);
            i++;
          } else {
            break;
          }
        }
      }
      content.push(
        <ul className="list-disc list-outside pl-5 mb-4 space-y-2 text-sm leading-relaxed text-gray-200" key={`ul-${i}`}>
          {items.map((it, idx) => (
            <li key={idx}>
              {renderInline(it)}
            </li>
          ))}
        </ul>,
      );
      continue;
    }

    // Check for numbered list item
    const listMatch = line.match(/^\s*\d+\.\s+(.*)/);
    if (listMatch) {
      const items: string[] = [listMatch[1]];
      i++;
      while (i < lines.length) {
        const nextLine = lines[i];
        if (nextLine.trim() === "") {
          let j = i + 1;
          while (j < lines.length && lines[j].trim() === "") {
            j++;
          }
          if (j < lines.length && lines[j].match(/^\s*\d+\.\s+/)) {
            i = j;
            const nextMatch = lines[i].match(/^\s*\d+\.\s+(.*)/);
            if (nextMatch) items.push(nextMatch[1]);
            i++;
          } else {
            break;
          }
        } else {
          const nextMatch = nextLine.match(/^\s*\d+\.\s+(.*)/);
          if (nextMatch) {
            items.push(nextMatch[1]);
            i++;
          } else {
            break;
          }
        }
      }
      content.push(
        <ol className="list-decimal list-outside pl-5 mb-4 space-y-2 text-sm leading-relaxed text-gray-200" key={`ol-${i}`}>
          {items.map((it, idx) => (
            <li key={idx}>
              {renderInline(it)}
            </li>
          ))}
        </ol>,
      );
      continue;
    }

    // Normal paragraph text block
    const paraLines: string[] = [line];
    i++;
    while (i < lines.length) {
      const nextLine = lines[i];
      if (nextLine.trim() === "" || nextLine.match(/^\s*[-*•]\s+/) || nextLine.match(/^\s*\d+\.\s+/)) {
        break;
      }
      paraLines.push(nextLine);
      i++;
    }
    content.push(
      <p className="mb-4 text-sm leading-relaxed text-gray-200 last:mb-0" key={`p-${i}`}>
        {renderInline(paraLines.join(" "))}
      </p>,
    );
  }

  return <div className="text-gray-200">{content}</div>;
}

function renderInline(text: string): React.ReactNode {
  // Replace **bold** with <strong>
  const parts: React.ReactNode[] = [];
  let lastIndex = 0;
  const boldRegex = /\*\*(.+?)\*\*/g;
  let match: RegExpExecArray | null;
  let key = 0;
  while ((match = boldRegex.exec(text)) !== null) {
    const idx = match.index;
    if (idx > lastIndex) {
      parts.push(text.slice(lastIndex, idx));
    }
    parts.push(
      <strong key={"b" + key} className="font-semibold">
        {match[1]}
      </strong>,
    );
    lastIndex = idx + match[0].length;
    key++;
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex));
  return parts.length === 1
    ? parts[0]
    : parts.map((p, i) => <span key={i}>{p}</span>);
}

export default function Chatbot() {
  const [showText, setShowText] = useState(false);
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<
    { from: "user" | "bot"; text: string; id: number }[]
  >([]);
  const [isTyping, setIsTyping] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setTimeout(() => {
      setShowText(true);
    }, 10000);
  }, []);

  useEffect(() => {
    // Auto-scroll to bottom when messages update
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open, isTyping]);

  useEffect(() => {
    // Focus input when chat opens
    if (open && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  function sendMessage() {
    const trimmed = input.trim();
    if (!trimmed) return;

    const userMsgId = Date.now();
    // Use the latest messages list including user's message for history when fetching
    const updatedMessages = [...messages, { from: "user" as const, text: trimmed, id: userMsgId }];
    setMessages(updatedMessages);
    setInput("");
    setIsTyping(true);

    // Send to server API
    (async () => {
      const botMsgId = Date.now() + 1;
      let botText = "";
      let hasAddedBotMessage = false;

      try {
        const resp = await fetch("/api/chatbot", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ message: trimmed, history: messages }),
        });

        if (!resp.ok) {
          const errData = await resp.json().catch(() => ({}));
          throw new Error(errData.error || "Server error");
        }

        const reader = resp.body?.getReader();
        if (!reader) {
          throw new Error("No response body");
        }

        setIsTyping(false);

        const decoder = new TextDecoder();
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          const chunk = decoder.decode(value, { stream: true });
          botText += chunk;

          if (!hasAddedBotMessage) {
            hasAddedBotMessage = true;
            setMessages((cur) => [
              ...cur,
              {
                from: "bot",
                text: botText,
                id: botMsgId,
              },
            ]);
          } else {
            setMessages((cur) =>
              cur.map((m) =>
                m.id === botMsgId ? { ...m, text: botText } : m
              )
            );
          }
        }
      } catch (err: any) {
        setIsTyping(false);
        const errMsg = err?.message || "Sorry - something went wrong.";
        if (hasAddedBotMessage) {
          setMessages((cur) =>
            cur.map((m) =>
              m.id === botMsgId ? { ...m, text: errMsg } : m
            )
          );
        } else {
          setMessages((cur) => [
            ...cur,
            {
              from: "bot",
              text: errMsg,
              id: botMsgId,
            },
          ]);
        }
      }
    })();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  }

  return (
    <>
      {/* Floating button */}
      <AnimatePresence>
        {!open && (
          <motion.button
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.08 }}
            onClick={() => setOpen(true)}
            aria-label="Open AI chat assistant"
            aria-expanded={false}
            aria-haspopup="dialog"
            className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-600 to-teal-400 text-white shadow-glow-md hover:shadow-glow-lg focus:outline-none focus:ring-4 ring-blue-500/30 cursor-none transition-all duration-300"
          >
            {/* animated outer ring */}
            <span
              className="absolute inset-0 rounded-full ring-2 ring-blue-400/40 animate-pulse-glow"
              aria-hidden="true"
            />
            {/* Animated teaser tooltip */}
            {showText && (
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  x: 0,
                  scale: 1,
                }}
                transition={{
                  type: "spring",
                  stiffness: 200,
                  damping: 15,
                }}
                className="absolute -top-14 right-0 hidden md:block pointer-events-none"
                aria-hidden="true"
              >
                <div className="relative glass-card border border-blue-500/40 rounded-2xl px-3.5 py-2 shadow-2xl backdrop-blur-xl">
                  {/* Content */}
                  <div className="relative flex items-center gap-2">
                    <motion.div
                      animate={{
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.1, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 1,
                      }}
                      className="flex-shrink-0 w-5 h-5 rounded-full bg-blue-500/20 flex items-center justify-center shadow-inner"
                    >
                      <span className="text-sm">✨</span>
                    </motion.div>
                    <p className="text-xs font-semibold text-gradient whitespace-nowrap">
                      Know more about me
                    </p>
                  </div>

                  {/* Arrow pointing to button */}
                  <div className="absolute -bottom-1.5 right-5 w-3 h-3 bg-gray-950 border-r border-b border-blue-500/40 transform rotate-45" />
                </div>
              </motion.div>
            )}
            <MessageSquare className="w-6 h-6 z-10 transition-transform duration-300" aria-hidden="true" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Chat popup */}
      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="false"
            aria-labelledby="chatbot-title"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="fixed bottom-3 sm:bottom-5 left-2 sm:left-4 right-2 sm:right-4 md:left-auto md:right-6 mx-auto md:mx-0 z-50 w-[calc(100vw-1rem)] sm:w-[380px] md:w-[420px] max-w-[calc(100vw-1rem)] md:max-w-[420px] h-[75vh] md:h-[620px] max-h-[85vh] bg-gray-950/90 backdrop-blur-2xl border border-white/15 rounded-2xl sm:rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.7)] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 bg-gray-900/70 backdrop-blur-md border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 border-2 border-gray-950 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.8)]" aria-hidden="true"></span>
                  <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <Bot className="w-5 h-5" aria-hidden="true" />
                  </div>
                </div>
                <div>
                  <h3 id="chatbot-title" className="text-sm font-bold font-grotesk text-white">Chat with Ameer (AI)</h3>
                  <p className="text-[11px] text-gray-400 font-medium">
                    Online & Ready
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1, rotate: 90 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setOpen(false)}
                aria-label="Close AI chat assistant"
                className="text-gray-400 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Messages area */}
            <div
              ref={listRef}
              data-lenis-prevent
              role="log"
              aria-live="polite"
              aria-relevant="additions"
              aria-label="Chat messages"
              className="flex-1 overflow-y-auto px-4 py-4 space-y-4 custom-scrollbar bg-gray-950/40"
            >
              {messages.length === 0 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="h-full flex flex-col items-center justify-center text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-2 shadow-inner" aria-hidden="true">
                    <Sparkles className="w-6 h-6 text-blue-400 animate-pulse" />
                  </div>
                  <div>
                    <p className="text-lg font-bold font-grotesk text-white">
                      Hello there!
                    </p>
                    <p className="text-sm text-gray-400 max-w-[220px] mx-auto mt-1 leading-relaxed">
                      I'm here to help you explore my projects, background, and skills. Ask me anything!
                    </p>
                  </div>
                </motion.div>
              )}

              <AnimatePresence initial={false}>
                {messages.map((m) => (
                  <motion.div
                    key={m.id}
                    initial={{ opacity: 0, y: 10, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ type: "spring", stiffness: 450, damping: 28 }}
                    className={`flex ${
                      m.from === "user" ? "justify-end" : "justify-start"
                    }`}
                  >
                    <motion.div
                      whileHover={
                        m.from === "user"
                          ? { scale: 1.02 }
                          : undefined
                      }
                      transition={{ type: "spring", stiffness: 300 }}
                      className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm shadow-sm break-words ${
                        m.from === "user"
                          ? "bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-br-sm shadow-glow-sm"
                          : "glass-card text-gray-200 rounded-bl-sm border border-white/10"
                      }`}
                    >
                      {m.from === "bot" ? (
                        <FormattedText text={m.text} />
                      ) : (
                        m.text
                      )}
                    </motion.div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Typing indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex justify-start"
                  role="status"
                  aria-label="AI is typing"
                >
                  <div className="glass-card border border-white/10 px-4 py-3 rounded-2xl rounded-bl-sm shadow-sm">
                    <div className="flex gap-1.5" aria-hidden="true">
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: 0,
                        }}
                        className="w-1.5 h-1.5 bg-blue-400 rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: 0.2,
                        }}
                        className="w-1.5 h-1.5 bg-cyan-400 rounded-full"
                      />
                      <motion.div
                        animate={{ y: [0, -5, 0] }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                          delay: 0.4,
                        }}
                        className="w-1.5 h-1.5 bg-indigo-400 rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Input area */}
            <div className="p-4 border-t border-white/10 bg-gray-900/60 backdrop-blur-md">
              <div className="flex gap-3 items-center bg-white/[0.04] backdrop-blur-md border border-white/10 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-blue-500/30 focus-within:border-blue-400/60 transition-all duration-300">
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={onKeyDown}
                  placeholder="Ask a question..."
                  disabled={isTyping}
                  aria-label="Type your message to the AI assistant"
                  className="flex-1 bg-transparent text-sm text-gray-200 placeholder:text-gray-500 focus:outline-none disabled:opacity-50"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={sendMessage}
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message to AI assistant"
                  className="p-2.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-600 disabled:bg-gray-800 disabled:from-transparent text-white transition-all flex items-center justify-center shadow-glow-sm disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
