"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Github, ExternalLink, Sparkles } from "lucide-react";
import { projects, type Project } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const accentStyles = {
  primary: { from: "from-primary/30", text: "text-primary", border: "group-hover:border-primary/50", glow: "group-hover:shadow-glow-primary" },
  secondary: { from: "from-secondary/30", text: "text-secondary", border: "group-hover:border-secondary/50", glow: "group-hover:shadow-glow-secondary" },
  accent: { from: "from-accent/30", text: "text-accent", border: "group-hover:border-accent/50", glow: "group-hover:shadow-glow-accent" },
} as const;

function ProjectVisual({ project }: { project: Project }) {
  const a = accentStyles[project.accent];
  return (
    <div className="relative h-44 w-full overflow-hidden rounded-2xl border border-white/10">
      <div className={cn("absolute inset-0 bg-gradient-to-br to-surface", a.from)} />
      <div className="absolute inset-0 bg-grid-glow [background-size:26px_26px] opacity-40" />
      {/* shimmer sweep */}
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-full" />
      {/* big monogram */}
      <span className="absolute -right-4 -top-6 font-display text-[8rem] font-extrabold leading-none text-white/[0.06]">
        {project.title.charAt(0)}
      </span>
      <div className="absolute left-5 top-5 flex items-center gap-2">
        <span className={cn("flex h-9 w-9 items-center justify-center rounded-lg glass", a.text)}>
          <Sparkles size={18} />
        </span>
        <span className="rounded-full bg-black/30 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-white/70">
          {project.category}
        </span>
      </div>
      <div className="absolute bottom-4 left-5 right-5">
        <p className={cn("font-mono text-xs", a.text)}>{project.tagline}</p>
      </div>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const a = accentStyles[project.accent];
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <GlassCard
        tilt
        className={cn(
          "group flex h-full flex-col gap-4 border-white/10 p-4 transition-all duration-300",
          a.border,
          a.glow
        )}
      >
        <ProjectVisual project={project} />

        <div className="flex flex-1 flex-col px-1">
          <h3 className="font-display text-lg font-semibold leading-snug">
            {project.title}
          </h3>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-white/60">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-2">
            {project.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-white/60"
              >
                {t}
              </span>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-3">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full glass px-4 py-2 text-xs font-medium text-white/80 transition-colors hover:text-primary"
              >
                <Github size={15} /> Code
              </a>
            )}
            <a
              href={project.demo ?? project.github ?? "#"}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-background",
                project.accent === "primary" && "bg-primary",
                project.accent === "secondary" && "bg-secondary text-white",
                project.accent === "accent" && "bg-accent"
              )}
            >
              <ExternalLink size={15} /> Live Demo
            </a>
          </div>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default function Projects() {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projects.map((p) => p.category)))],
    []
  );
  const [filter, setFilter] = useState("All");

  const filtered =
    filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute right-0 top-1/4 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[130px]" />
      <div className="container-max relative">
        <SectionHeading
          eyebrow="Selected Work"
          title="Featured Projects"
          subtitle="Production-minded AI products spanning LLMs, computer vision, machine learning and 3D."
        />

        <Reveal className="mb-10 flex flex-wrap justify-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300",
                filter === cat
                  ? "border-primary/60 bg-primary/15 text-primary shadow-glow-primary"
                  : "border-white/10 text-white/55 hover:border-white/25 hover:text-white"
              )}
            >
              {cat}
            </button>
          ))}
        </Reveal>

        <motion.div
          layout
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
