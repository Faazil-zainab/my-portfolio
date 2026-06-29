"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Loader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let current = 0;
    const interval = setInterval(() => {
      // ease toward 100 with slight randomness
      current += Math.max(1, (100 - current) * 0.06) + Math.random() * 2;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => setDone(true), 550);
      }
      setProgress(Math.floor(current));
    }, 90);
    return () => clearInterval(interval);
  }, []);

  // lock scroll while loading
  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-background"
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.7, ease: "easeInOut" }}
        >
          <div className="mesh-gradient pointer-events-none absolute inset-0 opacity-50" />

          {/* hologram rings */}
          <div className="relative mb-12 h-40 w-40">
            <span className="absolute inset-0 animate-spin-slow rounded-full border-t-2 border-primary/80" />
            <span
              className="absolute inset-3 rounded-full border-b-2 border-secondary/80"
              style={{ animation: "spin-slow 14s linear infinite reverse" }}
            />
            <span className="absolute inset-6 animate-spin-slow rounded-full border-l-2 border-accent/80" />
            <div className="absolute inset-0 flex items-center justify-center">
              <motion.span
                className="font-display text-5xl font-extrabold text-gradient"
                animate={{ opacity: [0.4, 1, 0.4] }}
                transition={{ duration: 1.6, repeat: Infinity }}
              >
                F
              </motion.span>
            </div>
            <div className="absolute inset-0 rounded-full bg-primary/10 blur-2xl" />
          </div>

          <div className="relative z-10 flex flex-col items-center gap-4">
            <p className="font-mono text-xs uppercase tracking-[0.4em] text-white/50">
              Initialising Neural Interface
            </p>
            <div className="h-[3px] w-64 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary via-secondary to-accent"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-mono text-sm text-white/70">{progress}%</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
