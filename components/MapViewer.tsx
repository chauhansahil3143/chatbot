import { motion, AnimatePresence } from "framer-motion";
import { X, Maximize2 } from "lucide-react";

export function MapViewer({ 
  mapState, 
  setMapState 
}: { 
  mapState: "closed" | "minimized" | "maximized"; 
  setMapState: (s: "closed" | "minimized" | "maximized") => void;
}) {
  return (
    <AnimatePresence>
      {mapState === "minimized" && (
        <motion.div
          initial={{ opacity: 0, x: 50, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 50, scale: 0.8 }}
          className="fixed bottom-8 right-8 z-50 w-72 rounded-2xl overflow-hidden shadow-2xl border border-white/20 glass-panel cursor-pointer group"
          onClick={() => setMapState("maximized")}
        >
          <img 
            src="/campus_map.jpg" 
            alt="Campus Map Preview" 
            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" 
          />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
             <Maximize2 className="text-white" size={32} />
          </div>
          <button 
            onClick={(e) => { e.stopPropagation(); setMapState("closed"); }}
            className="absolute top-2 right-2 p-1.5 bg-black/50 hover:bg-black/80 rounded-full text-white backdrop-blur-md transition-colors"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}

      {mapState === "maximized" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 md:p-8"
        >
          <button 
            onClick={() => setMapState("closed")}
            className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 rounded-full text-white backdrop-blur-md transition-colors border border-white/10"
          >
            <X size={24} />
          </button>
          <motion.img 
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            src="/campus_map.jpg" 
            alt="Campus Map Full" 
            className="w-auto h-auto max-w-full max-h-full rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/20" 
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
