"use client";

import {
  Brain,
  Wrench,
  Server,
  Cloud,
  type LucideIcon,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import { skills } from "@/lib/data";

const categoryMeta: Record<
  string,
  { icon: LucideIcon; tint: string; ring: string }
> = {
  "AI / GenAI": {
    icon: Brain,
    tint: "from-accent-500/10 to-violet-glow/10",
    ring: "ring-accent-500/20",
  },
  "Frameworks & Tooling": {
    icon: Wrench,
    tint: "from-violet-500/10 to-fuchsia-500/10",
    ring: "ring-violet-500/20",
  },
  "Backend & Languages": {
    icon: Server,
    tint: "from-emerald-500/10 to-teal-500/10",
    ring: "ring-emerald-500/20",
  },
  "Cloud & Enterprise": {
    icon: Cloud,
    tint: "from-sky-500/10 to-indigo-500/10",
    ring: "ring-sky-500/20",
  },
};

export default function Skills() {
  return (
    <section id="skills" className="section">
      <SectionHeader
        eyebrow="Skills & Stack"
        title={
          <>
            The toolkit behind{" "}
            <span className="accent-text">production-grade</span> AI systems.
          </>
        }
        description="Curated, not exhaustive. These are the tools I reach for when reliability, latency, and trust actually matter."
      />

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-5">
        {skills.map((cat, i) => {
          const meta = categoryMeta[cat.category] ?? categoryMeta["AI / GenAI"];
          const Icon = meta.icon;
          return (
            <Reveal key={cat.category} delay={i * 0.08}>
              <div className="card card-hover h-full p-6 group">
                <div
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${meta.tint} ring-1 ${meta.ring} text-ink-800`}
                >
                  <Icon size={18} />
                </div>
                <h3 className="font-display text-base font-semibold text-ink-900 mt-4">
                  {cat.category}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-ink-900/[0.06] bg-white/80 px-2.5 py-1 text-[12px] font-medium text-ink-700 transition-all duration-300 group-hover:border-ink-900/[0.1]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
