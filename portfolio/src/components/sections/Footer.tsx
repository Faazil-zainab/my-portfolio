"use client";

import { Github, Linkedin, Mail, Heart, ArrowUpRight } from "lucide-react";
import { personal, navLinks } from "@/lib/data";

function scrollTo(href: string) {
  const el = document.querySelector(href) as HTMLElement | null;
  if (!el) return;
  const lenis = (window as unknown as { lenis?: { scrollTo: (t: HTMLElement, o?: object) => void } }).lenis;
  if (lenis) lenis.scrollTo(el, { offset: -80 });
  else el.scrollIntoView({ behavior: "smooth" });
}

const socials = [
  { icon: Github, href: personal.socials.github, label: "GitHub" },
  { icon: Linkedin, href: personal.socials.linkedin, label: "LinkedIn" },
  { icon: Mail, href: personal.socials.email, label: "Email" },
];

export default function Footer() {
  const year = 2026;
  return (
    <footer className="relative mt-10 overflow-hidden">
      {/* animated waves */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 overflow-hidden">
        <svg
          className="absolute bottom-0 h-full w-[200%] animate-wave"
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          fill="none"
        >
          <path
            d="M0 80 C 240 20 480 140 720 80 C 960 20 1200 140 1440 80 L1440 160 L0 160 Z"
            fill="rgba(0,229,255,0.05)"
          />
          <path
            d="M0 100 C 240 40 480 160 720 100 C 960 40 1200 160 1440 100 L1440 160 L0 160 Z"
            fill="rgba(123,97,255,0.06)"
          />
        </svg>
      </div>

      {/* floating particles */}
      <div className="pointer-events-none absolute inset-0">
        {[...Array(14)].map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/40 animate-float-slow"
            style={{
              left: `${(i * 7.3) % 100}%`,
              top: `${(i * 13.7) % 80 + 10}%`,
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${6 + (i % 5)}s`,
            }}
          />
        ))}
      </div>

      <div className="relative border-t border-white/10 pt-16">
        <div className="container-max px-5 sm:px-8 lg:px-20 xl:px-28">
          <div className="grid grid-cols-1 gap-10 pb-12 md:grid-cols-3">
            <div>
              <button
                onClick={() => scrollTo("#home")}
                className="flex items-center gap-2 font-display text-2xl font-bold"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-secondary text-background shadow-glow-primary">
                  F
                </span>
                <span className="text-gradient">Mohamed Faazil</span>
              </button>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
                AI & Data Science Engineer building intelligent, cloud-native
                products from research to production.
              </p>
            </div>

            <div>
              <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-white/40">
                Navigate
              </h4>
              <ul className="grid grid-cols-2 gap-2">
                {navLinks.map((l) => (
                  <li key={l.href}>
                    <button
                      onClick={() => scrollTo(l.href)}
                      className="group inline-flex items-center gap-1 text-sm text-white/60 transition-colors hover:text-primary"
                    >
                      {l.label}
                      <ArrowUpRight
                        size={13}
                        className="opacity-0 transition-opacity group-hover:opacity-100"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-white/40">
                Connect
              </h4>
              <div className="flex gap-3">
                {socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="glass flex h-11 w-11 items-center justify-center rounded-xl text-white/70 transition-all duration-300 hover:-translate-y-1 hover:text-primary hover:shadow-glow-primary"
                  >
                    <s.icon size={19} />
                  </a>
                ))}
              </div>
              <a
                href={personal.socials.email}
                className="mt-4 inline-block text-sm text-white/55 transition-colors hover:text-primary"
              >
                {personal.email}
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-white/45">
              © {year} Mohamed Faazil. All rights reserved.
            </p>
            <p className="inline-flex items-center gap-1.5 text-xs text-white/45">
              Designed & built with
              <Heart size={12} className="fill-secondary text-secondary" />
              using Next.js · Three.js · Framer Motion
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
