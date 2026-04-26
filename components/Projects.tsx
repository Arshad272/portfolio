"use client";

import {
  ArrowUpRight,
  CircuitBoard,
  Layers,
  Star,
  GitBranch,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { projects } from "@/lib/data";

export default function Projects() {
  const flagship = projects.find((p) => p.flagship);
  const others = projects.filter((p) => !p.flagship);

  return (
    <section id="projects" className="section">
      <SectionHeader
        eyebrow="Projects"
        title={
          <>
            Selected work where{" "}
            <span className="accent-text">AI met production reality</span>.
          </>
        }
        description="Each project ships a non-trivial system into a real environment, with real users and real metrics behind it."
      />

      {flagship && <FlagshipCard project={flagship} />}

      <div className="mt-8 grid lg:grid-cols-2 gap-5 lg:gap-6">
        {others.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function FlagshipCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <Reveal>
      <article className="relative overflow-hidden rounded-3xl border border-white/70 bg-white/70 backdrop-blur-2xl shadow-glass">
        {/* Decorative gradient panel */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10"
        >
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-accent-300/40 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-violet-300/40 blur-3xl" />
        </div>

        <div className="grid lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-amber-700">
                <Star size={12} className="fill-amber-500 text-amber-500" />
                Flagship Project
              </span>
              <span className="chip">In production</span>
            </div>

            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.025em] text-ink-900 mt-4 leading-tight">
              {project.title}
            </h3>
            <p className="text-ink-600 text-base sm:text-lg mt-2">
              {project.subtitle}
            </p>

            <p className="text-ink-700 leading-relaxed mt-5 max-w-2xl">
              {project.description}
            </p>

            <div className="mt-6 grid grid-cols-3 gap-3">
              {project.impact.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-ink-900/[0.06] bg-white/70 p-3.5"
                >
                  <div className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.02em] text-ink-900">
                    {m.metric}
                  </div>
                  <div className="text-[11.5px] text-ink-500 leading-tight mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span key={s} className="chip">
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <ArchitectureDiagram steps={project.architecture} />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function ProjectCard({
  project,
}: {
  project: (typeof projects)[number];
}) {
  return (
    <article className="card card-hover h-full p-6 sm:p-7 group flex flex-col">
      <div className="flex items-start justify-between gap-3">
        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500/10 to-violet-glow/10 ring-1 ring-accent-500/15 text-accent-700">
          <Layers size={18} />
        </div>
        <span className="opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300 text-ink-400">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <h3 className="font-display text-xl font-semibold text-ink-900 mt-5 leading-snug">
        {project.title}
      </h3>
      <p className="text-sm text-ink-500 mt-1">{project.subtitle}</p>

      <p className="text-[15px] text-ink-700 leading-relaxed mt-4">
        {project.description}
      </p>

      <div className="mt-5 grid grid-cols-3 gap-2">
        {project.impact.map((m) => (
          <div
            key={m.label}
            className="rounded-lg border border-ink-900/[0.06] bg-white/60 p-2.5"
          >
            <div className="font-display text-[18px] font-semibold tracking-[-0.01em] text-ink-900 leading-tight">
              {m.metric}
            </div>
            <div className="text-[10.5px] text-ink-500 leading-tight mt-0.5">
              {m.label}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.map((s) => (
          <span key={s} className="chip">
            {s}
          </span>
        ))}
      </div>

      {project.architecture?.length ? (
        <div className="mt-5 pt-5 border-t border-ink-900/[0.06]">
          <div className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-ink-500 mb-3">
            <GitBranch size={12} />
            Architecture
          </div>
          <ul className="space-y-1.5">
            {project.architecture.slice(0, 4).map((step) => (
              <li
                key={step}
                className="flex items-start gap-2 text-[13px] text-ink-700"
              >
                <span className="mt-1.5 h-1 w-1 rounded-full bg-accent-500 shrink-0" />
                {step}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </article>
  );
}

function ArchitectureDiagram({ steps }: { steps: string[] }) {
  return (
    <div className="relative h-full rounded-2xl border border-ink-900/[0.06] bg-white/70 backdrop-blur-xl p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2 text-ink-700">
          <CircuitBoard size={16} className="text-accent-600" />
          <span className="text-[12px] font-medium uppercase tracking-[0.18em] text-ink-500">
            Architecture
          </span>
        </div>
        <span className="font-mono text-[10.5px] text-ink-400">
          v1.0 · live
        </span>
      </div>

      <ol className="relative space-y-3">
        <span
          aria-hidden
          className="absolute left-[15px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-300 via-ink-200 to-transparent"
        />
        {steps.map((s, i) => (
          <li key={s} className="relative flex items-start gap-3 pl-0">
            <span className="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-ink-900/10 text-[11.5px] font-mono font-semibold text-ink-700 shadow-soft">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="pt-1.5 text-[13.5px] text-ink-700 leading-snug">
              {s}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
