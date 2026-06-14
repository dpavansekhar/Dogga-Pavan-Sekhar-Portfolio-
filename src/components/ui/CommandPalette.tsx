"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Search, ArrowRight } from "lucide-react";

const commands = [
  { label: "Go to Home", action: "home", icon: "🏠" },
  { label: "Go to About", action: "about", icon: "👤" },
  { label: "Go to Skills", action: "skills", icon: "⚡" },
  { label: "Go to Experience", action: "experience", icon: "💼" },
  { label: "Go to Projects", action: "projects", icon: "🚀" },
  { label: "Go to Achievements", action: "achievements", icon: "🏆" },
  { label: "Go to Resume", action: "resume", icon: "📄" },
  { label: "Go to Contact", action: "contact", icon: "✉️" },
  { label: "Open GitHub", action: "github", icon: "🐙" },
  { label: "Open LinkedIn", action: "linkedin", icon: "💼" },
];

export default function CommandPalette({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (!open) setQuery("");
  }, [open]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const filtered = commands.filter((c) =>
    c.label.toLowerCase().includes(query.toLowerCase())
  );

  const run = (action: string) => {
    if (action === "github") {
      window.open("https://github.com/dpavansekhar", "_blank");
    } else if (action === "linkedin") {
      window.open("https://linkedin.com/in/dogga-pavan-sekhar", "_blank");
    } else {
      document.getElementById(action)?.scrollIntoView({ behavior: "smooth" });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-start justify-center pt-32 px-4 bg-black/60 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -10 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -10 }}
            transition={{ type: "spring", duration: 0.3 }}
            className="glass-strong rounded-2xl w-full max-w-md border border-white/10 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-white/5">
              <Search size={14} className="text-white/30" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search commands..."
                className="flex-1 bg-transparent text-sm text-white/80 placeholder-white/20 outline-none"
              />
              <kbd className="text-xs text-white/20 px-1.5 py-0.5 rounded border border-white/10">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-72 overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="text-center py-6 text-white/20 text-sm">No commands found</div>
              ) : (
                filtered.map((cmd) => (
                  <button
                    key={cmd.action}
                    onClick={() => run(cmd.action)}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors group text-left"
                  >
                    <span className="text-sm">{cmd.icon}</span>
                    <span className="text-sm text-white/70 flex-1">{cmd.label}</span>
                    <ArrowRight size={12} className="text-white/20 group-hover:text-white/50 transition-colors" />
                  </button>
                ))
              )}
            </div>

            <div className="px-4 py-2 border-t border-white/5 flex items-center gap-4">
              <span className="text-xs text-white/20">Press</span>
              <kbd className="text-xs text-white/20 px-1 py-0.5 rounded border border-white/10">↵</kbd>
              <span className="text-xs text-white/20">to select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
