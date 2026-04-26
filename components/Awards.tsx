"use client";

import { Trophy, Medal, Award } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { awards } from "@/lib/data";

const icons = [Award, Trophy, Medal];

export default function Awards() {
  return (
    <section id="awards" className="section">
      <SectionHeader
        eyebrow="Recognition"
        title={
          <>
            Awards that reward{" "}
            <span className="accent-text">real impact</span>, not just effort.
          </>
        }
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch">
        {awards.map((a, i) => {
          const Icon = icons[i % icons.length];
          return (
            <Reveal key={a.title} delay={i * 0.08} className="h-full">
              <article className="card card-hover relative overflow-hidden h-full flex flex-col p-6 sm:p-7">
                <div
                  aria-hidden
                  className="absolute -top-16 -right-16 h-48 w-48 rounded-full bg-gradient-to-br from-amber-300/30 to-accent-300/30 blur-3xl"
                />

                <div className="flex items-start gap-5 flex-1">
                  <span className="relative inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 text-white shadow-[0_15px_30px_-10px_rgba(245,158,11,0.6)] p-3.5">
                    <Icon className="h-full w-full" strokeWidth={2.25} />
                    <span className="absolute inset-0 rounded-2xl ring-1 ring-white/40" />
                    <span className="absolute inset-1 rounded-xl ring-1 ring-white/15" />
                  </span>
                  <div className="min-w-0 flex flex-col flex-1">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-amber-700">
                      {a.badge}
                    </div>
                    <h3 className="font-display text-xl font-semibold text-ink-900 mt-1.5 leading-snug">
                      {a.title}
                    </h3>
                    <p className="text-sm text-ink-500 mt-1 font-medium">
                      {a.org}
                    </p>
                    <p className="text-[15px] text-ink-700 leading-relaxed mt-4">
                      {a.detail}
                    </p>
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
