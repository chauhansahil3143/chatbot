"use client";

import { motion } from "framer-motion";
import { Sparkles, User } from "lucide-react";
import ReactMarkdown from "react-markdown";

interface ChatMessageProps {
  role: "user" | "bot";
  text: string;
}

export function ChatMessage({ role, text }: ChatMessageProps) {
  const isBot = role === "bot";

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 200, damping: 20 }}
      className={`flex w-full ${isBot ? "justify-start" : "justify-end"} mb-6`}
    >
      <div className={`flex max-w-[85%] gap-3 ${isBot ? "flex-row" : "flex-row-reverse"}`}>
        {/* Avatar */}
        <div
          className={`flex-shrink-0 h-8 w-8 rounded-full flex items-center justify-center mt-1
            ${
              isBot
                ? "bg-gradient-to-br from-[var(--brand)] to-blue-500 shadow-[0_0_10px_var(--brand)] text-white"
                : "glass text-[var(--text-muted)]"
            }
          `}
        >
          {isBot ? <Sparkles size={14} /> : <User size={14} />}
        </div>

        {/* Bubble */}
        <div
          className={`px-5 py-3.5 rounded-2xl text-sm leading-relaxed border border-white/10 backdrop-blur-md
            ${
              isBot
                ? "glass text-[var(--text-primary)] rounded-tl-sm"
                : "bg-[var(--brand)] text-white rounded-tr-sm shadow-[0_4px_20px_var(--brand)]"
            }
          `}
        >
          {isBot ? (
            <ReactMarkdown
              components={{
                // Render links properly — open in new tab
                a: ({ href, children }) => {
                  const isPdfBtn = children?.toString().includes("Download Official PDF");
                  if (isPdfBtn) {
                    return (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex mt-3 mb-1 items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-[var(--brand)] to-blue-500 text-white font-medium text-xs rounded-xl shadow-[0_4px_15px_rgba(0,0,0,0.3)] hover:scale-[1.02] hover:shadow-[0_6px_20px_rgba(59,91,255,0.4)] transition-all active:scale-[0.98] border border-white/20"
                      >
                        {children}
                      </a>
                    );
                  }
                  return (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--brand)] underline underline-offset-2 hover:opacity-80 transition-opacity font-medium"
                    >
                      {children}
                    </a>
                  );
                },
                // Bold text
                strong: ({ children }) => (
                  <strong className="font-semibold text-white">{children}</strong>
                ),
                // Inline code
                code: ({ children }) => (
                  <code className="bg-white/10 rounded px-1.5 py-0.5 text-xs font-mono">{children}</code>
                ),
                // Lists
                ul: ({ children }) => (
                  <ul className="list-disc list-inside mt-1 space-y-1">{children}</ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside mt-1 space-y-1">{children}</ol>
                ),
                li: ({ children }) => (
                  <li className="text-[var(--text-primary)]">{children}</li>
                ),
                // Paragraphs with spacing
                p: ({ children }) => (
                  <p className="mb-2 last:mb-0">{children}</p>
                ),
                // Tables
                table: ({ children }) => (
                  <div className="overflow-x-auto mt-2">
                    <table className="text-xs border-collapse w-full">{children}</table>
                  </div>
                ),
                th: ({ children }) => (
                  <th className="border border-white/20 px-3 py-1.5 text-left font-semibold bg-white/10">{children}</th>
                ),
                td: ({ children }) => (
                  <td className="border border-white/10 px-3 py-1.5">{children}</td>
                ),
              }}
            >
              {text}
            </ReactMarkdown>
          ) : (
            // User messages stay as plain text
            text
          )}
        </div>
      </div>
    </motion.div>
  );
}
