"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GraduationCap } from "lucide-react";

export function OnboardingModal({ isOpen, onComplete }: { isOpen: boolean; onComplete: (data: { branch: string; semester: string }) => void }) {
  const [branch, setBranch] = useState("");
  const [semester, setSemester] = useState("");

  // Load existing data if re-opening
  useEffect(() => {
    if (isOpen) {
      const saved = localStorage.getItem("bvm_student_profile");
      if (saved) {
        const parsed = JSON.parse(saved);
        setBranch(parsed.branch || "");
        setSemester(parsed.semester || "");
      }
    }
  }, [isOpen]);

  const handleSave = () => {
    if (!branch || !semester) return;
    const data = { branch, semester };
    localStorage.setItem("bvm_student_profile", JSON.stringify(data));
    onComplete(data);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="glass-panel w-full max-w-sm rounded-3xl p-8 shadow-2xl border border-white/20"
          >
            <div className="flex justify-center mb-6">
              <div className="h-14 w-14 rounded-full bg-gradient-to-br from-[var(--brand)] to-blue-600 flex items-center justify-center text-white shadow-[0_0_20px_var(--brand)]">
                <GraduationCap size={28} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-center text-white mb-2">Welcome to BVM</h2>
            <p className="text-[var(--text-muted)] text-sm text-center mb-8">Select your branch and semester</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Your Branch</label>
                <select 
                  value={branch}
                  onChange={(e) => setBranch(e.target.value)}
                  className="w-full bg-[rgba(255,255,255,0.05)] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--brand)] transition-colors"
                >
                  <option value="" disabled>Select branch...</option>
                  <option value="Computer Engineering">Computer Engineering (CP)</option>
                  <option value="Information Technology">Information Technology (IT)</option>
                  <option value="Electronics">Electronics (EC)</option>
                  <option value="Mechanical Engineering">Mechanical Engineering</option>
                  <option value="Production Engineering">Production Engineering</option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Electrical Engineering">Electrical Engineering</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[var(--text-muted)] uppercase tracking-wider mb-2">Your Semester</label>
                <select 
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full bg-[rgba(255,255,255,0.05)] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[var(--brand)] transition-colors"
                >
                  <option value="" disabled>Select semester...</option>
                  {[1,2,3,4,5,6,7,8].map((sem) => (
                    <option key={sem} value={`Semester ${sem}`}>Semester {sem}</option>
                  ))}
                </select>
              </div>

              <button 
                onClick={handleSave}
                disabled={!branch || !semester}
                className="w-full mt-6 bg-[var(--brand)] hover:bg-blue-600 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl transition-all active:scale-95 shadow-[0_4px_15px_rgba(0,102,255,0.3)]"
              >
                Save Profile
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
