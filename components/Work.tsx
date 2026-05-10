"use client";

import { featuredProjects } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import { ArrowUpRight, GitBranch, Database, Shield } from "lucide-react";
import { useState, type ElementType } from "react";

const icons: Record<string, ElementType> = {
  "01": Database,
  "02": GitBranch,
  "03": Shield,
};

export default function Work() {
  return (
    <section id="work" className="relative py-24 lg:py-32 border-t border-ink-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          index="02"
          kicker="SELECTED WORK"
          title="Three systems, shipped, still running."
          description="Each one started as a real production problem — slow dashboards, drifting numbers, silent data loss. These are the cases where the work mattered."
        />

        <div className="space-y-px bg-ink-700">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.id} project={p} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof featuredProjects)[number];
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);
  const Icon = icons[project.id] || Database;

  return (
    <article
      className={`bg-ink-950 transition-all duration-500 ${
        open ? "bg-ink-900/40" : "hover:bg-ink-900/20"
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left p-6 lg:p-10 group"
      >
        <div className="grid grid-cols-12 gap-4 lg:gap-8 items-start">
          <div className="col-span-12 lg:col-span-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-bone-300">
                /{project.id}
              </span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-2">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 border border-ink-600 group-hover:border-signal-dim transition-colors flex items-center justify-center shrink-0">
                <Icon size={16} className="text-bone-300 group-hover:text-signal transition-colors" />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-bone-300 mt-3">
                {project.code}
              </span>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-7">
            <h3 className="display-xl text-3xl lg:text-5xl text-bone-50 mb-3 leading-[0.95]">
              {project.title}
            </h3>
            <p className="text-bone-200 text-base lg:text-lg mb-3 italic font-light">
              {project.subtitle}
            </p>
            <p className="text-bone-300 text-sm">{project.domain}</p>
          </div>

          <div className="col-span-12 lg:col-span-2 flex justify-end">
            <div
              className={`w-12 h-12 border border-ink-600 flex items-center justify-center transition-all ${
                open
                  ? "bg-signal text-ink-950 border-signal rotate-45"
                  : "group-hover:border-bone-50"
              }`}
            >
              <ArrowUpRight size={18} />
            </div>
          </div>
        </div>
      </button>

      {/* Expanded detail */}
      <div
        className={`grid transition-all duration-700 ease-out ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-6 lg:px-10 pb-10">
            <div className="border-t border-ink-700 pt-10 grid grid-cols-12 gap-6 lg:gap-8">
              <div className="col-span-12 lg:col-span-3 lg:col-start-2">
                <span className="mono-tag mb-3 block">// problem</span>
                <p className="text-bone-100 text-sm leading-relaxed">
                  {project.problem}
                </p>
              </div>

              <div className="col-span-12 lg:col-span-4">
                <span className="mono-tag mb-3 block">// approach</span>
                <ul className="space-y-3">
                  {project.approach.map((a, i) => (
                    <li key={i} className="flex gap-3 text-sm text-bone-100">
                      <span className="font-mono text-bone-300 shrink-0 w-6">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="leading-relaxed">{a}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-12 lg:col-span-3">
                <span className="mono-tag mb-3 block">// impact</span>
                <ul className="space-y-3">
                  {project.impact.map((imp, i) => (
                    <li
                      key={i}
                      className="flex gap-3 text-sm text-bone-50 border-l-2 border-signal pl-3"
                    >
                      {imp}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-12 lg:col-span-10 lg:col-start-2 mt-4 pt-6 border-t border-ink-700/60">
                <span className="mono-tag mb-3 block">// stack</span>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-3 py-1 bg-ink-800 border border-ink-600 text-bone-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
