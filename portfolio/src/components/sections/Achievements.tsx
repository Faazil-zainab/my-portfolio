"use client";

import { Rocket, Briefcase, Award, Cpu, Github } from "lucide-react";
import { stats } from "@/lib/data";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import Reveal from "@/components/ui/Reveal";
import GlassCard from "@/components/ui/GlassCard";

const iconMap = { Rocket, Briefcase, Award, Cpu, Github } as const;

export default function Achievements() {
  return (
    <section className="relative px-5 py-10 sm:px-8 lg:px-20 xl:px-28">
      <div className="container-max">
        <Reveal>
          <GlassCard className="relative overflow-hidden p-8 sm:p-12">
            <div className="mesh-gradient pointer-events-none absolute inset-0 opacity-30" />
            <div className="relative grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-5">
              {stats.map((s, i) => {
                const Icon = iconMap[s.icon as keyof typeof iconMap] ?? Cpu;
                return (
                  <Reveal key={s.label} delay={i * 0.08} className="text-center">
                    <div className="flex flex-col items-center gap-2">
                      <Icon className="text-primary" size={26} />
                      <span className="font-display text-4xl font-extrabold text-gradient sm:text-5xl">
                        <AnimatedCounter value={s.value} suffix={s.suffix} />
                      </span>
                      <span className="text-xs font-medium uppercase tracking-wider text-white/55">
                        {s.label}
                      </span>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  );
}
