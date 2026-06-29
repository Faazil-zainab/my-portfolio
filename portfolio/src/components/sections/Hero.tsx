"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import { Download, FolderGit2, Mail, ArrowDown, Sparkles } from "lucide-react";
import { personal, roles } from "@/lib/data";
import TypingText from "@/components/ui/TypingText";
import MagneticButton from "@/components/ui/MagneticButton";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="h-48 w-48 animate-pulse-glow rounded-full bg-primary/20 blur-3xl" />
    </div>
  ),
});

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.2 } },
};
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

function scrollTo(href: string) {
  const el = document.querySelector(href) as HTMLElement | null;
  if (!el) return;
  const lenis = (window as unknown as { lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).lenis;
  if (lenis) lenis.scrollTo(el, { offset: -80 });
  else el.scrollIntoView({ behavior: "smooth" });
}

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full items-center overflow-hidden"
    >
      {/* animated mesh gradient bg */}
      <div className="mesh-gradient pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute inset-0 bg-grid-glow [background-size:60px_60px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* floating glass shapes */}
      <div className="pointer-events-none absolute left-[8%] top-[22%] h-24 w-24 animate-float rounded-3xl glass rotate-12 opacity-60" />
      <div className="pointer-events-none absolute right-[10%] top-[30%] h-16 w-16 animate-float-slow rounded-full glass opacity-50" />
      <div className="pointer-events-none absolute bottom-[16%] left-[14%] h-20 w-20 animate-float-slow rounded-2xl glass -rotate-6 opacity-40" />

      {/* 3D scene */}
      <div className="absolute inset-0 z-0 lg:left-[34%]">
        <HeroCanvas />
      </div>

      {/* content */}
      <div className="container-max relative z-10 grid w-full grid-cols-1 items-center gap-8 px-5 sm:px-8 lg:grid-cols-2 lg:px-20 xl:px-28">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start"
        >
          <motion.div
            variants={item}
            className="glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.2em] text-accent"
          >
            <Sparkles size={14} className="text-accent" />
            Available for AI / ML roles · 2026
          </motion.div>

          <motion.p
            variants={item}
            className="mb-2 font-mono text-sm text-primary"
          >
            Hi, I&apos;m
          </motion.p>

          <motion.h1
            variants={item}
            className="font-display text-5xl font-extrabold leading-[0.95] sm:text-6xl md:text-7xl xl:text-8xl"
          >
            <span className="block text-white">{personal.firstName}</span>
            <span className="block text-gradient">{personal.lastName}</span>
          </motion.h1>

          <motion.div
            variants={item}
            className="mt-5 flex h-9 items-center font-display text-xl font-semibold sm:text-2xl md:text-3xl"
          >
            <TypingText words={roles} />
          </motion.div>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-white/60 sm:text-lg"
          >
            {personal.bio}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4"
          >
            <MagneticButton href={personal.resumeUrl} download variant="primary">
              <Download size={18} /> Download Resume
            </MagneticButton>
            <MagneticButton onClick={() => scrollTo("#projects")} variant="outline">
              <FolderGit2 size={18} /> View Projects
            </MagneticButton>
            <MagneticButton onClick={() => scrollTo("#contact")} variant="ghost">
              <Mail size={18} /> Contact Me
            </MagneticButton>
          </motion.div>
        </motion.div>

        {/* spacer column for 3D on large screens */}
        <div className="hidden lg:block" aria-hidden />
      </div>

      {/* scroll cue */}
      <motion.button
        onClick={() => scrollTo("#about")}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2 text-white/50 hover:text-primary"
        aria-label="Scroll to about"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
          Scroll
        </span>
        <span className="flex h-9 w-5 items-start justify-center rounded-full border border-white/20 p-1">
          <motion.span
            className="h-1.5 w-1 rounded-full bg-primary"
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
        </span>
        <ArrowDown size={14} className="animate-bounce" />
      </motion.button>

      {/* bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
