"use client";

import { Compass, Layers3, RefreshCcw } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { aboutNarrative } from "@/lib/data";

const icons = [Compass, Layers3, RefreshCcw];

export default function About() {
  return (
    <section id="about" className="section">
      <SectionHeader
        eyebrow="About"
        title={
          <>
            I build AI systems that have to work on{" "}
            <span className="accent-text">Monday morning</span> — not just demo
            well on a Friday.
          </>
        }
      />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14">
        <div className="lg:col-span-7 space-y-5">
          {aboutNarrative.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05}>
              <p className="text-base sm:text-[17px] text-ink-700 leading-[1.75]">
                {p}
              </p>
            </Reveal>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-4">
          {aboutNarrative.pillars.map((pillar, i) => {
            const Icon = icons[i % icons.length];
            return (
              <Reveal key={pillar.title} delay={0.1 + i * 0.08}>
                <div className="card card-hover p-5 sm:p-6 group">
                  <div className="flex items-start gap-4">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500/10 to-violet-glow/10 text-accent-700 ring-1 ring-accent-500/15 group-hover:from-accent-500 group-hover:to-violet-glow group-hover:text-white transition-all duration-500">
                      <Icon size={18} />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-ink-900">
                        {pillar.title}
                      </h3>
                      <p className="text-sm text-ink-600 leading-relaxed mt-1.5">
                        {pillar.copy}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
