"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  LayoutDashboard,
  Database,
  Cloud,
  BrainCircuit,
  Wrench,
} from "lucide-react";
import { skillCategories } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const iconMap = {
  Code2,
  Server,
  LayoutDashboard,
  Database,
  Cloud,
  BrainCircuit,
  Wrench,
} as const;

const colorMap = {
  primary: {
    text: "text-primary",
    ring: "hover:border-primary/50",
    chip: "hover:border-primary/60 hover:text-primary hover:shadow-glow-primary",
    glow: "bg-primary/15",
  },
  secondary: {
    text: "text-secondary",
    ring: "hover:border-secondary/50",
    chip: "hover:border-secondary/60 hover:text-secondary hover:shadow-glow-secondary",
    glow: "bg-secondary/15",
  },
  accent: {
    text: "text-accent",
    ring: "hover:border-accent/50",
    chip: "hover:border-accent/60 hover:text-accent hover:shadow-glow-accent",
    glow: "bg-accent/15",
  },
} as const;

export default function Skills() {
  return (
    <section id="skills" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-secondary/10 blur-[120px]" />
      <div className="container-max relative">
        <SectionHeading
          eyebrow="Tech Arsenal"
          title="Skills & Expertise"
          subtitle="A full-stack AI toolkit — from model training to cloud deployment and polished interfaces."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((cat, i) => {
            const Icon = iconMap[cat.icon as keyof typeof iconMap] ?? Code2;
            const c = colorMap[cat.color];
            return (
              <Reveal key={cat.name} delay={(i % 3) * 0.08} className="h-full">
                <GlassCard
                  className={cn(
                    "group relative h-full overflow-hidden p-6 transition-colors",
                    c.ring
                  )}
                >
                  <div
                    className={cn(
                      "pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full blur-2xl transition-opacity duration-500 opacity-40 group-hover:opacity-90",
                      c.glow
                    )}
                  />
                  <div className="mb-5 flex items-center gap-3">
                    <span
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-xl glass",
                        c.text
                      )}
                    >
                      <Icon size={22} />
                    </span>
                    <h3 className="font-display text-lg font-semibold">{cat.name}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    {cat.skills.map((skill, j) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: j * 0.04, type: "spring", stiffness: 220 }}
                        whileHover={{ y: -4 }}
                        className={cn(
                          "cursor-default select-none rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/75 transition-all duration-300",
                          c.chip
                        )}
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </GlassCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
