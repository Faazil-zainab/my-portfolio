"use client";

import { Briefcase, CheckCircle2 } from "lucide-react";
import { experiences } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";

export default function Experience() {
  return (
    <section id="experience" className="section-padding relative">
      <div className="container-max">
        <SectionHeading
          eyebrow="Career Path"
          title="Work Experience"
          subtitle="Hands-on industry experience across enterprise cloud, ERP and full-stack development."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="absolute left-0 top-0 hidden h-full w-px bg-gradient-to-b from-primary via-secondary to-transparent sm:left-1/2 sm:block" />

          <div className="flex flex-col gap-8">
            {experiences.map((exp, i) => {
              const left = i % 2 === 0;
              return (
                <Reveal
                  key={exp.role + exp.company}
                  direction={left ? "right" : "left"}
                  className={`relative sm:w-1/2 ${
                    left ? "sm:pr-10" : "sm:ml-auto sm:pl-10"
                  }`}
                >
                  {/* node */}
                  <span
                    className={`absolute top-6 hidden h-4 w-4 items-center justify-center sm:flex ${
                      left ? "-right-2" : "-left-2"
                    }`}
                  >
                    <span className="absolute h-4 w-4 animate-ping rounded-full bg-primary/30" />
                    <span className="h-3 w-3 rounded-full bg-gradient-to-br from-primary to-secondary shadow-glow-primary" />
                  </span>

                  <GlassCard className="p-6 transition-colors hover:border-primary/40 sm:p-7">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary">
                        <Briefcase size={20} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold leading-tight">
                          {exp.role}
                        </h3>
                        <p className="text-sm font-medium text-secondary">
                          {exp.company}
                        </p>
                      </div>
                    </div>
                    <div className="mb-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-white/50">
                      <span className="text-accent">{exp.period}</span>
                      <span>·</span>
                      <span>{exp.location}</span>
                    </div>

                    <ul className="flex flex-col gap-2.5">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex gap-2.5 text-sm text-white/65">
                          <CheckCircle2
                            size={16}
                            className="mt-0.5 shrink-0 text-primary"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {exp.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </GlassCard>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
