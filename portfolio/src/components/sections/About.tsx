"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, MapPin, Mail, Sparkles } from "lucide-react";
import { education, personal, stats } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { Rocket, Briefcase, Award, Cpu, Github } from "lucide-react";

const iconMap = { Rocket, Briefcase, Award, Cpu, Github } as const;

export default function About() {
  return (
    <section id="about" className="section-padding relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Who I Am"
          title="About Me"
          subtitle="Engineering intelligent systems at the intersection of AI, cloud, and the web."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* profile image */}
          <Reveal direction="right" className="lg:col-span-4">
            <GlassCard tilt className="relative h-full overflow-hidden p-3">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl">
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-background/70 via-transparent to-transparent" />
                <Image
                  src={personal.photo}
                  alt={personal.name}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover object-top transition-transform duration-700 hover:scale-105"
                  priority
                />
                {/* animated ring sweep */}
                <div className="pointer-events-none absolute inset-0 z-20 rounded-2xl ring-1 ring-inset ring-primary/20" />
              </div>
              <div className="absolute bottom-6 left-6 z-20">
                <p className="font-display text-xl font-bold">{personal.name}</p>
                <p className="font-mono text-xs text-primary">{personal.title}</p>
              </div>
              <span className="absolute right-5 top-5 z-20 flex items-center gap-1.5 rounded-full bg-accent/15 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" />
                Open to work
              </span>
            </GlassCard>
          </Reveal>

          {/* bio + counters */}
          <div className="flex flex-col gap-6 lg:col-span-8">
            <Reveal direction="left">
              <GlassCard className="p-7 sm:p-8">
                <Sparkles className="mb-4 text-primary" size={26} />
                <p className="text-lg leading-relaxed text-white/75">
                  {personal.summary}
                </p>
                <div className="mt-6 flex flex-wrap gap-4 text-sm text-white/60">
                  <span className="inline-flex items-center gap-2">
                    <MapPin size={16} className="text-secondary" />
                    {personal.location}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <Mail size={16} className="text-secondary" />
                    {personal.email}
                  </span>
                </div>
              </GlassCard>
            </Reveal>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
              {stats.map((s, i) => {
                const Icon = iconMap[s.icon as keyof typeof iconMap] ?? Cpu;
                return (
                  <Reveal key={s.label} delay={i * 0.07}>
                    <GlassCard className="group flex h-full flex-col items-center justify-center gap-1 p-4 text-center transition-colors hover:border-primary/40">
                      <Icon
                        size={22}
                        className="mb-1 text-primary transition-transform group-hover:scale-110"
                      />
                      <span className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                        <AnimatedCounter value={s.value} suffix={s.suffix} />
                      </span>
                      <span className="text-[11px] leading-tight text-white/55">
                        {s.label}
                      </span>
                    </GlassCard>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>

        {/* education timeline */}
        <div className="mt-16">
          <Reveal>
            <h3 className="mb-8 flex items-center gap-3 font-display text-2xl font-bold">
              <GraduationCap className="text-accent" /> Education
            </h3>
          </Reveal>
          <div className="relative ml-3 border-l border-white/10 pl-8">
            {education.map((edu, i) => (
              <Reveal key={edu.title} delay={i * 0.1} className="relative pb-10 last:pb-0">
                <span className="absolute -left-[41px] top-1 flex h-5 w-5 items-center justify-center">
                  <span className="absolute h-5 w-5 animate-ping rounded-full bg-primary/30" />
                  <span className="h-3 w-3 rounded-full bg-gradient-to-br from-primary to-secondary shadow-glow-primary" />
                </span>
                <GlassCard className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h4 className="font-display text-lg font-semibold">{edu.title}</h4>
                    <span className="rounded-full bg-white/5 px-3 py-1 font-mono text-xs text-primary">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-secondary">{edu.org}</p>
                  <p className="text-xs text-white/45">{edu.location}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/60">
                    {edu.detail}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
