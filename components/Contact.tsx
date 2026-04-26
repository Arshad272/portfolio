"use client";

import {
  Mail,
  Phone,
  Linkedin,
  Github,
  ArrowUpRight,
  MapPin,
  Calendar,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { profile } from "@/lib/data";

export default function Contact() {
  return (
    <section id="contact" className="section">
      <SectionHeader
        eyebrow="Contact"
        title={
          <>
            Have a hard problem worth{" "}
            <span className="accent-text">an AI engineer</span>?
          </>
        }
        description="Open to senior AI engineering roles, collaborations on Agentic AI systems, and conversations with teams shipping GenAI in production."
      />

      <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Channels */}
        <div className="lg:col-span-7 space-y-3">
          <Reveal>
            <ContactRow
              icon={<Mail size={16} />}
              label="Email"
              value={profile.email}
              href={`mailto:${profile.email}`}
              primary
            />
          </Reveal>
          <Reveal delay={0.05}>
            <ContactRow
              icon={<Phone size={16} />}
              label="Phone"
              value={profile.phone}
              href={`tel:${profile.phone.replace(/\s/g, "")}`}
            />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactRow
              icon={<Linkedin size={16} />}
              label="LinkedIn"
              value="linkedin.com/in/arshad272"
              href={profile.linkedin}
              external
            />
          </Reveal>
          <Reveal delay={0.15}>
            <ContactRow
              icon={<Github size={16} />}
              label="GitHub"
              value="github.com/arshad272"
              href={profile.github}
              external
            />
          </Reveal>
        </div>

        {/* Status / Currently */}
        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <div className="card relative overflow-hidden p-6 sm:p-7 h-full">
              <div
                aria-hidden
                className="pointer-events-none absolute -top-24 -right-24 h-56 w-56 rounded-full bg-accent-300/30 blur-3xl"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute -bottom-24 -left-24 h-56 w-56 rounded-full bg-violet-300/25 blur-3xl"
              />

              <div className="relative">
                <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-500">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Currently
                </div>

                <p className="mt-4 text-[15.5px] text-ink-700 leading-relaxed">
                  Engineer at{" "}
                  <span className="font-semibold text-ink-900">
                    Virtusa Consulting Services
                  </span>
                  . Open to conversations about senior AI engineering roles
                  where multi-agent systems and production reliability matter.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  <MetaTile
                    icon={<MapPin size={14} />}
                    label="Based in"
                    value={profile.location}
                  />
                  <MetaTile
                    icon={<Calendar size={14} />}
                    label="Response time"
                    value="< 48 hours"
                  />
                </div>

                <a
                  href={`mailto:${profile.email}`}
                  className="btn-primary group mt-7 w-full"
                >
                  <Mail size={15} />
                  Email me directly
                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  href,
  external,
  primary,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
  external?: boolean;
  primary?: boolean;
}) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={`group flex items-center gap-4 rounded-2xl border p-4 sm:p-5 transition-all duration-500 ${
        primary
          ? "border-accent-500/20 bg-gradient-to-br from-white to-accent-50/60 hover:border-accent-500/40 hover:shadow-glow"
          : "border-ink-900/[0.06] bg-white/70 hover:bg-white hover:-translate-y-0.5 hover:shadow-soft"
      }`}
    >
      <span
        className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
          primary
            ? "bg-gradient-to-br from-accent-500 to-violet-glow text-white shadow-glow"
            : "bg-ink-900/[0.05] text-ink-700 group-hover:bg-ink-900/[0.08]"
        } transition-all duration-300`}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <div className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-500">
          {label}
        </div>
        <div className="text-[15px] font-semibold text-ink-900 truncate">
          {value}
        </div>
      </div>
      <ArrowUpRight
        size={16}
        className="text-ink-400 group-hover:text-ink-700 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </a>
  );
}

function MetaTile({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-ink-900/[0.06] bg-white/70 backdrop-blur p-3.5">
      <div className="flex items-center gap-1.5 text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink-500">
        <span className="text-ink-400">{icon}</span>
        {label}
      </div>
      <div className="mt-1.5 text-[14px] font-semibold text-ink-900">
        {value}
      </div>
    </div>
  );
}
