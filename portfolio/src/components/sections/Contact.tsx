"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Linkedin,
  Github,
  Phone,
  MapPin,
  Send,
  Download,
  CheckCircle2,
} from "lucide-react";
import { personal } from "@/lib/data";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

function Field({
  id,
  label,
  type = "text",
  textarea,
  value,
  onChange,
  required,
}: {
  id: string;
  label: string;
  type?: string;
  textarea?: boolean;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const active = focused || value.length > 0;
  const common =
    "peer w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 pb-2.5 pt-6 text-sm text-white outline-none transition-all duration-300 focus:border-primary/60 focus:bg-white/[0.05] focus:shadow-glow-primary";

  return (
    <div className="relative">
      {textarea ? (
        <textarea
          id={id}
          rows={4}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={cn(common, "resize-none")}
        />
      ) : (
        <input
          id={id}
          type={type}
          required={required}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={common}
        />
      )}
      <label
        htmlFor={id}
        className={cn(
          "pointer-events-none absolute left-4 font-mono text-white/45 transition-all duration-200",
          active ? "top-2 text-[10px] uppercase tracking-wider text-primary" : "top-4 text-sm"
        )}
      >
        {label}
      </label>
    </div>
  );
}

const contactCards = [
  { icon: Mail, label: "Email", value: personal.email, href: personal.socials.email, color: "text-primary" },
  { icon: Linkedin, label: "LinkedIn", value: "mohamed-faazil", href: personal.socials.linkedin, color: "text-secondary" },
  { icon: Github, label: "GitHub", value: "Faazil-zainab", href: personal.socials.github, color: "text-accent" },
  { icon: Phone, label: "Phone", value: personal.phone, href: `tel:${personal.phone.replace(/\s/g, "")}`, color: "text-primary" },
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}\n${form.email}`
    );
    window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      <div className="pointer-events-none absolute left-1/4 top-1/3 h-[360px] w-[360px] rounded-full bg-secondary/10 blur-[130px]" />
      <div className="container-max relative">
        <SectionHeading
          eyebrow="Get In Touch"
          title="Let's Build Something"
          subtitle="Have a role, project or idea in mind? My inbox is always open."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* form */}
          <Reveal direction="right">
            <GlassCard className="p-7 sm:p-8">
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <Field id="name" label="Your Name" value={form.name} onChange={(v) => setForm({ ...form, name: v })} required />
                <Field id="email" label="Your Email" type="email" value={form.email} onChange={(v) => setForm({ ...form, email: v })} required />
                <Field id="message" label="Your Message" textarea value={form.message} onChange={(v) => setForm({ ...form, message: v })} required />

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group relative mt-1 inline-flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-primary to-secondary px-6 py-3.5 font-semibold text-background shadow-glow-primary transition-shadow hover:shadow-glow-secondary"
                >
                  {sent ? (
                    <>
                      <CheckCircle2 size={18} /> Opening your mail app…
                    </>
                  ) : (
                    <>
                      <Send size={18} /> Send Message
                    </>
                  )}
                  <span className="absolute inset-0 -translate-x-full bg-white/25 transition-transform duration-700 group-hover:translate-x-full" />
                </motion.button>
              </form>
            </GlassCard>
          </Reveal>

          {/* contact info + map */}
          <Reveal direction="left" className="flex flex-col gap-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {contactCards.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="glass group flex items-center gap-3 rounded-2xl p-4 transition-all duration-300 hover:border-white/25 hover:shadow-glass"
                >
                  <span className={cn("flex h-11 w-11 items-center justify-center rounded-xl glass transition-transform group-hover:scale-110", c.color)}>
                    <c.icon size={20} />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-white/45">{c.label}</p>
                    <p className="truncate text-sm font-medium text-white/85">{c.value}</p>
                  </div>
                </a>
              ))}
            </div>

            <GlassCard className="flex items-center gap-3 p-4">
              <MapPin className="text-accent" size={20} />
              <p className="text-sm text-white/70">
                {personal.location} — {personal.pincode}
              </p>
            </GlassCard>

            <div className="relative flex-1 overflow-hidden rounded-3xl border border-white/10 glass p-1.5">
              <iframe
                title="Chennai location map"
                src="https://maps.google.com/maps?q=Chennai,Tamil%20Nadu&t=&z=11&ie=UTF8&iwloc=&output=embed"
                className="h-full min-h-[220px] w-full rounded-2xl grayscale-[0.4] invert-[0.92] hue-rotate-180 contrast-[0.9]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <a
              href={personal.resumeUrl}
              download
              className="inline-flex items-center justify-center gap-2 rounded-xl glass px-6 py-3.5 font-semibold text-white transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Download size={18} /> Download My Resume
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
