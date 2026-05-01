"use client";

import { Camera, Send, X } from "lucide-react";
import { useRef, useState } from "react";

export function ChatInput({ onSend, isGenerating }: { onSend: (text: string, image: string | null) => void, isGenerating: boolean }) {
  const [text, setText] = useState("");
  const [image, setImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSend = () => {
    if ((!text.trim() && !image) || isGenerating) return;
    onSend(text, image);
    setText("");
    setImage(null);
  };

  return (
    <div className="flex flex-col gap-3 w-full p-4 glass rounded-3xl relative">
      {image && (
        <div className="relative w-20 h-20 rounded-xl overflow-hidden border border-white/20">
          <img src={image} className="object-cover w-full h-full" alt="upload preview" />
          <button 
            onClick={() => setImage(null)}
            className="absolute top-1 right-1 bg-black/50 rounded-full p-1 hover:bg-black/80 transition-colors"
          >
            <X size={12} className="text-white" />
          </button>
        </div>
      )}
      <div className="flex items-center gap-2">
        <input 
          type="file" 
          accept="image/*" 
          hidden 
          ref={fileInputRef} 
          onChange={handleFileChange} 
        />
        <button 
          onClick={() => fileInputRef.current?.click()}
          className="p-3 rounded-2xl glass text-[var(--text-muted)] hover:text-white transition-colors border border-transparent hover:border-white/10"
          title="Upload Photo of Notice Board"
        >
          <Camera size={20} />
        </button>
        <input 
          className="flex-1 bg-transparent text-white outline-none placeholder:text-[var(--text-muted)] px-2"
          placeholder="Ask a question or upload a notice..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button 
          onClick={handleSend}
          disabled={(!text.trim() && !image) || isGenerating}
          className="p-3 rounded-2xl bg-[var(--brand)] text-white shadow-[0_0_15px_var(--brand)] hover:scale-105 active:scale-95 disabled:opacity-50 disabled:hover:scale-100 transition-all"
        >
          <Send size={20} />
        </button>
      </div>
    </div>
  );
}
