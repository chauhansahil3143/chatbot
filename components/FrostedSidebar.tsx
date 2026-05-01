import { motion } from "framer-motion";
import { Book, Calendar, HelpCircle, Map, GraduationCap, Users, Music } from "lucide-react";

export function FrostedSidebar({ profile, onOpenMap }: { profile?: any; onOpenMap?: () => void }) {
  const links = [
    { icon: <Map size={18} />, label: "Campus Map & Labs", href: "#" },
    { icon: <Calendar size={18} />, label: "Academic Schedule", href: "https://www.bvmengineering.ac.in/" },
    { icon: <Book size={18} />, label: "Syllabus (All Branches)", href: "https://bvmengineering.ac.in/common_page1.aspx?page_id=7205" },
    { icon: <GraduationCap size={18} />, label: "Placement Records", href: "https://www.bvmengineering.ac.in/" },
    { icon: <Music size={18} />, label: "Cultural Events & Fests", href: "https://www.bvmengineering.ac.in/" },
    { icon: <Users size={18} />, label: "Campus Life & Clubs", href: "https://www.bvmengineering.ac.in/" },
    { icon: <HelpCircle size={18} />, label: "Newcomer FAQs", href: "https://www.bvmengineering.ac.in/" },
  ];

  return (
    <motion.aside
      initial={{ opacity: 0, x: -20, filter: "blur(10px)" }}
      animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="glass-panel w-72 h-full flex flex-col rounded-3xl p-6 m-4 hidden md:flex"
    >
      <div className="flex items-center gap-3 mb-8">
        <div className="h-8 w-8 rounded-xl bg-[var(--brand)] flex items-center justify-center text-white shadow-[0_0_15px_var(--brand)]">
          <GraduationCap size={20} />
        </div>
        <h2 className="text-xl font-bold tracking-tight text-white">BVM Guide</h2>
      </div>

      <div className="mb-4 px-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)]">
          Quick Access
        </h3>
      </div>

      <nav className="flex flex-col gap-2 flex-1">
        {links.map((link, idx) => (
          <motion.a
            key={idx}
            href={link.href !== "#" ? link.href : undefined}
            onClick={(e) => {
              if (link.label === "Campus Map & Labs" && onOpenMap) {
                e.preventDefault();
                onOpenMap();
              }
            }}
            target={link.href !== "#" ? "_blank" : undefined}
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, x: 4, backgroundColor: "rgba(255,255,255,0.05)" }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-[var(--text-muted)] hover:text-white transition-colors duration-200 border border-transparent hover:border-white/5"
          >
            <div className="text-[var(--brand)] opacity-80">{link.icon}</div>
            <span className="font-medium text-sm">{link.label}</span>
          </motion.a>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-[rgba(255,255,255,0.1)]">
        <p className="text-[10px] text-[var(--text-muted)] text-center opacity-70">
          The Unofficial Guide for BVM Freshers
        </p>
      </div>
    </motion.aside>
  );
}
