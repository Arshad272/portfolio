"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Mail,
  Sparkles,
  Trophy,
  BrainCircuit,
  Award,
  Network,
  Rocket,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { profile, heroEssence } from "@/lib/data";

const essenceIcons: Record<string, LucideIcon> = {
  network: Network,
  rocket: Rocket,
  workflow: Workflow,
  trophy: Trophy,
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pt-32 sm:pt-36 lg:pt-40 pb-20 sm:pb-24 lg:pb-28"
    >
      {/* Background layers */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-aurora" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-soft" />
      <div className="pointer-events-none absolute inset-0 -z-10 noise opacity-[0.5] mix-blend-overlay" />

      {/* Floating blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-20 -left-20 h-[28rem] w-[28rem] rounded-full bg-accent-300/40 blur-3xl animate-blob -z-10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-8rem] h-[26rem] w-[26rem] rounded-full bg-violet-300/40 blur-3xl animate-blob-slow -z-10"
      />

      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Headline */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full border border-ink-900/10 bg-white/70 backdrop-blur-md px-3.5 py-1.5 text-xs font-medium text-ink-700 shadow-soft"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Available for impactful AI roles
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.9, delay: 0.05, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="h1 mt-6"
            >
              Building{" "}
              <span className="relative inline-block">
                <span className="accent-text">intelligent systems</span>
                <svg
                  aria-hidden
                  viewBox="0 0 300 12"
                  className="absolute -bottom-2 left-0 w-full h-3 text-accent-400"
                  preserveAspectRatio="none"
                >
                  <path
                    d="M2 9 C 80 1, 220 1, 298 9"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <br />
              that solve real problems{" "}
              <span className="gradient-text">at scale.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lead mt-6 max-w-2xl"
            >
              I&apos;m{" "}
              <span className="font-semibold text-ink-900">{profile.name}</span>
              , an AI Engineer specializing in{" "}
              <span className="font-semibold text-ink-900">Agentic AI</span>,{" "}
              <span className="font-semibold text-ink-900">RAG architectures</span>, and
              enterprise GenAI automation. I ship multi-agent systems that run in
              production — not slide decks that look good in demos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="btn-primary group">
                View Projects
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </a>
              <a href="#contact" className="btn-ghost group">
                <Mail size={16} className="text-ink-700" />
                Contact Me
              </a>
            </motion.div>

            {/* Tech chips row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="mt-10"
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-ink-500 mb-3">
                Working with
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  "Python",
                  "FastAPI",
                  "LangChain",
                  "LangGraph",
                  "FAISS / RAG",
                  "Azure",
                  "ServiceNow",
                  "Gemini",
                  "DeepAgents",
                  "Model Context Protocol",
                  "Prompt Engineering",
                  "NLP",
                  "Machine Learning"
                ].map((t) => (
                  <span key={t} className="chip">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: Portrait card */}
          <div className="lg:col-span-5">
            <PortraitCard />
          </div>
        </div>

        {/* Essence strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {heroEssence.map((item, i) => {
            const Icon = essenceIcons[item.iconKey] ?? Sparkles;
            const isAward = item.iconKey === "trophy";
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: 0.7 + i * 0.08,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className={`group relative rounded-2xl border p-5 transition-all duration-500 hover:-translate-y-0.5 ${
                  isAward
                    ? "border-amber-500/20 bg-gradient-to-br from-amber-50/80 to-white hover:border-amber-500/30 hover:shadow-[0_20px_50px_-20px_rgba(245,158,11,0.35)]"
                    : "border-ink-900/[0.06] bg-white/65 backdrop-blur-xl hover:bg-white/85 hover:shadow-soft hover:border-ink-900/[0.1]"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-500 ${
                      isAward
                        ? "bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-[0_10px_25px_-10px_rgba(245,158,11,0.6)]"
                        : "bg-gradient-to-br from-accent-500/10 to-violet-glow/10 ring-1 ring-accent-500/15 text-accent-700 group-hover:from-accent-500 group-hover:to-violet-glow group-hover:text-white group-hover:ring-transparent"
                    }`}
                  >
                    <Icon size={17} />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[15px] font-semibold leading-snug tracking-[-0.01em] text-ink-900">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[12.5px] leading-snug text-ink-500">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

function PortraitCard() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="relative mx-auto w-full max-w-md lg:max-w-none"
    >
      {/* Outer glow */}
      <div
        aria-hidden
        className="absolute -inset-8 rounded-[2.5rem] bg-gradient-to-br from-accent-300/40 via-violet-300/30 to-transparent blur-3xl -z-10"
      />

      {/* Decorative gradient frame */}
      <div className="relative rounded-[2rem] p-[1.5px] bg-gradient-to-br from-white/90 via-accent-200/70 to-violet-200/70 shadow-glass">
        <div className="relative rounded-[1.95rem] bg-white/70 backdrop-blur-2xl p-3 sm:p-4">
          {/* Photo */}
          <div className="relative overflow-hidden rounded-[1.5rem] aspect-[4/5] sm:aspect-[5/6] bg-ink-100">
            <Image
              src="/arshad.jpg"
              alt="Arshad K — AI Engineer"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 480px"
              className="object-cover object-center scale-[1.02]"
            />

            {/* Soft top-down gradient for legibility */}
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-950/45 via-ink-950/10 to-transparent"
            />

            {/* Identity caption inside photo */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-white/25 px-2.5 py-1 text-[10.5px] font-medium tracking-wider text-white uppercase">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 animate-ping" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
                </span>
                AI Engineer · Virtusa
              </div>
              <h3 className="mt-3 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white drop-shadow-sm">
                Arshad K
              </h3>
              <p className="mt-1 text-[13.5px] text-white/85">
                Agentic AI · GenAI Systems · Production-grade
              </p>
            </div>

            {/* Subtle frame inset */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-[1.5rem] ring-1 ring-inset ring-white/10"
            />
          </div>
        </div>
      </div>

      {/* Floating identity badges */}
      <FloatingBadge
        className="absolute -top-4 -right-3 sm:-top-6 sm:-right-6"
        delay={0.5}
        variant="primary"
        icon={<BrainCircuit size={14} />}
        label="Architect"
        value="Agentic AI"
      />

      <FloatingBadge
        className="absolute -bottom-5 -left-3 sm:-bottom-6 sm:-left-6"
        delay={0.65}
        variant="default"
        icon={<Network size={14} />}
        label="RAG · Multi-Agent"
        value="LangGraph"
      />

      <FloatingBadge
        className="absolute top-1/2 -right-2 sm:-right-7 -translate-y-1/2"
        delay={0.8}
        variant="amber"
        icon={<Trophy size={14} />}
        label="IntelliOps Hackathon"
        value="Winner"
      />

      <FloatingBadge
        className="absolute top-6 -left-3 sm:-left-6 hidden sm:flex"
        delay={0.9}
        variant="amber"
        icon={<Award size={14} />}
        label="Certificate of Excellence"
        value="Pinnacle Performer"
      />

      <FloatingBadge
        className="absolute -bottom-3 right-4 sm:right-10 hidden sm:flex"
        delay={1.05}
        variant="default"
        icon={<Award size={14} />}
        label="HighFlyer · Q2 FY26"
        compact
      />
    </motion.div>
  );
}

function FloatingBadge({
  className,
  delay = 0,
  icon,
  label,
  value,
  variant = "default",
  compact,
}: {
  className?: string;
  delay?: number;
  icon: React.ReactNode;
  label: string;
  value?: string;
  variant?: "default" | "primary" | "amber";
  compact?: boolean;
}) {
  const variantClass =
    variant === "primary"
      ? "bg-gradient-to-br from-accent-500 to-violet-glow text-white shadow-glow border-white/40"
      : variant === "amber"
      ? "bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-[0_15px_30px_-10px_rgba(245,158,11,0.55)] border-white/40"
      : "bg-white/85 backdrop-blur-xl text-ink-900 border-white/70 shadow-glass";

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`pointer-events-none ${className ?? ""}`}
    >
      <div
        className={`flex items-center gap-2.5 rounded-2xl border px-3 ${
          compact ? "py-2" : "py-2.5"
        } animate-float [animation-delay:${delay}s] ${variantClass}`}
        style={{ animationDelay: `${delay}s` }}
      >
        <span
          className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
            variant === "default"
              ? "bg-gradient-to-br from-accent-500/15 to-violet-glow/15 text-accent-700"
              : "bg-white/20 text-white"
          }`}
        >
          {icon}
        </span>
        <div className="leading-tight">
          {value && (
            <div
              className={`font-display text-[15px] font-semibold tracking-[-0.01em] ${
                variant === "default" ? "text-ink-900" : "text-white"
              }`}
            >
              {value}
            </div>
          )}
          <div
            className={`text-[11px] ${
              variant === "default" ? "text-ink-500" : "text-white/85"
            } ${compact && !value ? "text-[12px] font-medium" : ""}`}
          >
            {label}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
