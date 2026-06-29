"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [down, setDown] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const ringX = useSpring(x, { stiffness: 220, damping: 24, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 220, damping: 24, mass: 0.6 });
  const glowX = useSpring(x, { stiffness: 60, damping: 18, mass: 1 });
  const glowY = useSpring(y, { stiffness: 60, damping: 18, mass: 1 });

  useEffect(() => {
    const isFinePointer =
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!isFinePointer) return;

    setEnabled(true);
    document.body.classList.add("custom-cursor-active");

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement;
      const interactive = target.closest(
        "a, button, input, textarea, select, [data-cursor='hover'], [role='button']"
      );
      setHovering(Boolean(interactive));
    };
    const onDown = () => setDown(true);
    const onUp = () => setDown(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.body.classList.remove("custom-cursor-active");
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden lg:block">
      {/* soft glow */}
      <motion.div
        style={{ left: glowX, top: glowY }}
        className="absolute h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/20 blur-3xl"
        animate={{ scale: hovering ? 1.4 : 1 }}
        transition={{ type: "spring", stiffness: 150, damping: 20 }}
      />
      {/* ring */}
      <motion.div
        style={{ left: ringX, top: ringY }}
        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-primary/70 mix-blend-difference"
        animate={{
          width: hovering ? 56 : 34,
          height: hovering ? 56 : 34,
          opacity: 1,
          borderColor: hovering ? "rgba(0,255,163,0.9)" : "rgba(0,229,255,0.7)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      />
      {/* dot */}
      <motion.div
        style={{ left: x, top: y }}
        className="absolute h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
        animate={{ scale: down ? 0.5 : hovering ? 0.4 : 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
      />
    </div>
  );
}
