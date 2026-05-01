"use client";

import { useState, useRef, useEffect } from "react";
import { ChatMessage } from "./ChatMessage";
import { ChatInput } from "./ChatInput";
import { motion } from "framer-motion";

interface Message {
  id: string;
  role: "user" | "bot";
  text: string;
}

export function ChatInterface({ profile, onEditProfile }: { profile?: any; onEditProfile: () => void }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "init",
      role: "bot",
      text: "Hey! I'm your BVM Senior. What's up?",
    },
  ]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [lastImageSent, setLastImageSent] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
    }
  }, [messages, isGenerating]);

  const handleSend = async (text: string, image: string | null) => {
    if (!text.trim() && !image) return;

    const newMsgId = Date.now().toString();
    const displayMsg = text || "[Image Uploaded]";
    
    setMessages((prev) => [...prev, { id: newMsgId, role: "user", text: displayMsg }]);
    setIsGenerating(true);
    setLastImageSent(!!image);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          message: text, 
          image, 
          profile,
          history: messages 
        }),
      });

      if (!res.ok) throw new Error("API failed");

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), role: "bot", text: data.reply },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { id: "err", role: "bot", text: "Oops, my network is acting up. Try again?" },
      ]);
    } finally {
      setIsGenerating(false);
      setLastImageSent(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-[calc(100vh-2rem)] my-4 mr-4 relative glass-panel rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
      {/* Header */}
      <div className="w-full bg-white/5 border-b border-white/10 py-5 px-8 flex items-center justify-between z-10">
        <div className="flex flex-col">
          <h1 className="text-xl font-bold text-white tracking-tight">Ask BVM</h1>
          <span className="text-xs text-[var(--brand)] font-medium flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand)] animate-pulse" />
            Online
          </span>
        </div>
        {profile && (
          <button 
            onClick={onEditProfile}
            className="text-xs font-semibold px-3 py-1.5 bg-white/5 hover:bg-white/10 transition-colors cursor-pointer rounded-xl text-[var(--text-muted)] hover:text-white border border-white/10 shadow-sm backdrop-blur-md"
            title="Change Branch / Semester"
          >
            {profile.branch} • {profile.semester} ✎
          </button>
        )}
      </div>

      {/* Messages */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto scrollbar-none p-4 md:p-8 flex flex-col gap-2 max-w-3xl mx-auto w-full z-0"
      >
        {messages.map((msg) => (
          <ChatMessage key={msg.id} role={msg.role} text={msg.text} />
        ))}
        
        {/* Loading State / Scanning Animation */}
        {isGenerating && (
          <div className="flex w-full justify-start mb-6">
            <div className="glass px-5 py-3.5 rounded-2xl flex items-center gap-3">
              {lastImageSent ? (
                <>
                  <div className="relative h-6 w-6 rounded-full overflow-hidden border border-[var(--brand)]/30">
                    <div className="absolute inset-0 bg-[var(--brand)] opacity-10" />
                    <motion.div 
                      animate={{ y: ["-100%", "100%"] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      className="absolute top-0 w-full h-1 bg-[var(--brand)] shadow-[0_0_8px_var(--brand)]"
                    />
                  </div>
                  <span className="text-xs font-mono text-[var(--brand)] animate-pulse tracking-wide">Scanning Document...</span>
                </>
              ) : (
                <div className="flex gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ y: [0, -5, 0] }}
                      transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.1 }}
                      className="h-2 w-2 rounded-full bg-[var(--brand)]"
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-4 md:p-8 pt-0 w-full max-w-3xl mx-auto z-10">
        <ChatInput onSend={handleSend} isGenerating={isGenerating} />
      </div>
    </div>
  );
}
