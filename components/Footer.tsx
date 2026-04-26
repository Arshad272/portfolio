import { Linkedin, Github, Mail, ArrowUp } from "lucide-react";
import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="relative mt-12 border-t border-ink-900/[0.06] bg-white/60 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="font-display text-base font-semibold text-ink-900">
              Arshad K
            </div>
            <p className="text-sm text-ink-500 mt-1">
              AI Engineer · Building Agentic AI for the enterprise.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-900/10 bg-white/70 text-ink-700 hover:text-ink-900 hover:bg-white transition-colors duration-300"
            >
              <Mail size={16} />
            </a>
            <a
              href={profile.linkedin}
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-900/10 bg-white/70 text-ink-700 hover:text-ink-900 hover:bg-white transition-colors duration-300"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={profile.github}
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ink-900/10 bg-white/70 text-ink-700 hover:text-ink-900 hover:bg-white transition-colors duration-300"
            >
              <Github size={16} />
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="ml-1 inline-flex items-center gap-1.5 rounded-xl border border-ink-900/10 bg-white/70 px-3 h-10 text-[13px] font-medium text-ink-700 hover:text-ink-900 hover:bg-white transition-colors duration-300"
            >
              <ArrowUp size={14} />
              Top
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-ink-900/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[12.5px] text-ink-500">
          <p>
            © {new Date().getFullYear()} Arshad K. Built with Next.js &amp;
            Tailwind CSS.
          </p>
          <p className="font-mono text-[11.5px]">
            Designed and engineered with care.
          </p>
        </div>
      </div>
    </footer>
  );
}
