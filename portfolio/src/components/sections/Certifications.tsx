"use client";

import { Cloud, Code2, Database, LayoutDashboard, Boxes, BadgeCheck } from "lucide-react";
import { certifications, type Certification } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import { cn } from "@/lib/utils";

const iconMap = { Cloud, Code2, Database, LayoutDashboard, Boxes } as const;

const colorMap = {
  primary: "text-primary",
  secondary: "text-secondary",
  accent: "text-accent",
} as const;

function Card({ cert }: { cert: Certification }) {
  const Icon = iconMap[cert.icon as keyof typeof iconMap] ?? BadgeCheck;
  return (
    <div className="group relative w-[300px] shrink-0 sm:w-[340px]">
      <div className="glass h-full rounded-3xl p-6 transition-all duration-300 group-hover:border-white/25 group-hover:shadow-glass">
        <div className="mb-4 flex items-center justify-between">
          <span className={cn("flex h-12 w-12 items-center justify-center rounded-2xl glass", colorMap[cert.color])}>
            <Icon size={24} />
          </span>
          <BadgeCheck className={cn("opacity-70", colorMap[cert.color])} size={22} />
        </div>
        <h3 className="font-display text-lg font-semibold leading-snug">{cert.title}</h3>
        <p className={cn("mt-1 text-sm font-medium", colorMap[cert.color])}>{cert.issuer}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/55">{cert.detail}</p>
      </div>
    </div>
  );
}

export default function Certifications() {
  // duplicate the list for a seamless marquee loop
  const loop = [...certifications, ...certifications];
  return (
    <section id="certifications" className="section-padding relative overflow-hidden">
      <div className="container-max relative">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          subtitle="Validated expertise across cloud AI, full-stack and database technologies."
        />
      </div>

      {/* marquee */}
      <div className="group relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
        <div className="flex w-max gap-6 px-6 animate-marquee group-hover:[animation-play-state:paused]">
          {loop.map((cert, i) => (
            <Card key={`${cert.title}-${i}`} cert={cert} />
          ))}
        </div>
      </div>
    </section>
  );
}
