"use client";

import { motion } from "framer-motion";

export default function LoadingScreen() {
  return (
    <motion.div
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-4"
      >
        {/* Logo mark */}
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-2xl shadow-indigo-500/30">
          <span className="text-white font-bold text-xl">DPS</span>
        </div>

        {/* Loading bar */}
        <div className="w-48 h-0.5 bg-white/5 rounded-full overflow-hidden mt-4">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.2, ease: "easeInOut", repeat: Infinity }}
            className="h-full w-1/2 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full"
          />
        </div>

        <p className="text-white/30 text-xs font-mono mt-2">
          Initializing AI Portfolio...
        </p>
      </motion.div>
    </motion.div>
  );
}
