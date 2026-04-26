"use client";

import { Briefcase, Sparkles, Target, Wrench, TrendingUp } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { experience } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="section">
      <SectionHeader
        eyebrow="Experience"
        title={
          <>
            From <span className="accent-text">prototype</span> to platform —
            shipped to production.
          </>
        }
        description="Each story below is a real problem, a real system I built, and a measurable outcome. No filler."
      />

      <div className="relative">
        {/* Timeline line */}
        <div
          aria-hidden
          className="hidden md:block absolute left-[14px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-300/60 via-ink-200 to-transparent"
        />

        <div className="space-y-12">
          {experience.map((exp, i) => (
            <div key={`${exp.company}-${exp.role}-${i}`} className="relative">
              {/* Timeline dot */}
              <Reveal>
                <div className="md:pl-12">
                  <div className="flex items-start gap-4 mb-6">
                    <span className="hidden md:flex absolute left-0 top-1.5 h-7 w-7 items-center justify-center rounded-full bg-white border border-ink-900/10 shadow-soft">
                      <span className="h-2.5 w-2.5 rounded-full bg-gradient-to-br from-accent-500 to-violet-glow" />
                    </span>
                    <div className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-violet-glow text-white shadow-glow">
                      <Briefcase size={16} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <h3 className="h3">{exp.role}</h3>
                        <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-ink-300" />
                        <span className="text-ink-600 font-medium">
                          {exp.company}
                        </span>
                      </div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-500">
                        <span className="font-mono text-[12.5px]">
                          {exp.period}
                        </span>
                        <span className="h-1 w-1 rounded-full bg-ink-300" />
                        <span>{exp.location}</span>
                      </div>
                      <p className="lead mt-3 max-w-3xl">{exp.blurb}</p>
                    </div>
                  </div>
                </div>
              </Reveal>

              <div className="md:pl-12 grid md:grid-cols-2 gap-4 lg:gap-5">
                {exp.highlights.map((h, j) => (
                  <Reveal key={h.title} delay={0.05 + j * 0.06}>
                    <article className="card card-hover h-full p-5 sm:p-6">
                      <div className="flex items-start gap-3">
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500/10 to-violet-glow/10 ring-1 ring-accent-500/15 text-accent-700">
                          <Sparkles size={16} />
                        </span>
                        <h4 className="font-display text-[17px] font-semibold leading-snug text-ink-900">
                          {h.title}
                        </h4>
                      </div>

                      <div className="mt-4 space-y-3">
                        <Bullet
                          icon={<Target size={13} />}
                          label="Problem"
                          text={h.problem}
                        />
                        <Bullet
                          icon={<Wrench size={13} />}
                          label="Built"
                          text={h.built}
                        />
                        <Bullet
                          icon={<TrendingUp size={13} />}
                          label="Impact"
                          text={h.impact}
                          highlight
                        />
                      </div>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {h.tags.map((t) => (
                          <span key={t} className="chip">
                            {t}
                          </span>
                        ))}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bullet({
  icon,
  label,
  text,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  text: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-start gap-3">
      <span
        className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
          highlight
            ? "bg-emerald-500/10 text-emerald-700 ring-1 ring-emerald-500/20"
            : "bg-ink-900/[0.05] text-ink-700"
        }`}
      >
        {icon}
      </span>
      <p
        className={`text-sm leading-relaxed ${
          highlight ? "text-ink-800" : "text-ink-600"
        }`}
      >
        <span
          className={`font-semibold ${
            highlight ? "text-emerald-700" : "text-ink-900"
          }`}
        >
          {label}:
        </span>{" "}
        {text}
      </p>
    </div>
  );
}
