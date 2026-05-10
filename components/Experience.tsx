import { experience, education } from "@/lib/data";
import SectionHeader from "./SectionHeader";
import { Fragment } from "react";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-24 lg:py-32 border-t border-ink-700"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          index="03"
          kicker="EXPERIENCE"
          title="Five years, two domains, one thread."
          description="From banking compliance to real-estate analytics — same craft, different consumers. The constants are SQL fluency, lakehouse discipline, and stakeholder trust."
        />

        <div className="space-y-px bg-ink-700">
          {experience.map((job, i) => (
            <div
              key={job.company}
              className="bg-ink-950 hover:bg-ink-900/30 transition-colors p-6 lg:p-10"
            >
              <div className="grid grid-cols-12 gap-4 lg:gap-8">
                <div className="col-span-12 lg:col-span-3">
                  <div className="font-mono text-xs text-bone-300 mb-2">
                    /{String(i + 1).padStart(2, "0")} · {job.period}
                  </div>
                  <h3 className="display-xl text-2xl lg:text-3xl text-bone-50 leading-tight mb-1">
                    {job.company}
                  </h3>
                  <p className="text-bone-300 text-sm">{job.location}</p>
                </div>

                <div className="col-span-12 lg:col-span-9">
                  <div className="flex items-baseline gap-3 mb-6">
                    <span className="signal-dot" />
                    <h4 className="text-bone-50 text-lg font-medium">
                      {job.role}
                    </h4>
                  </div>

                  <ul className="space-y-3 mb-6">
                    {job.highlights.map((h, j) => (
                      <li
                        key={j}
                        className="flex gap-4 text-bone-100 text-sm lg:text-base leading-relaxed"
                      >
                        <span className="font-mono text-bone-400 shrink-0">
                          —
                        </span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-x-3 gap-y-1 pt-4 border-t border-ink-700/60">
                    {job.stack.map((tech, idx) => (
                      <Fragment key={tech}>
                        {idx > 0 && (
                          <span className="text-bone-400 font-mono text-[10px]">
                            ·
                          </span>
                        )}
                        <span className="font-mono text-[10px] uppercase tracking-wider text-bone-300">
                          {tech}
                        </span>
                      </Fragment>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-16 grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-2">
            <span className="mono-tag">// education</span>
          </div>
          <div className="col-span-12 lg:col-span-10 grid md:grid-cols-2 gap-px bg-ink-700">
            {education.map((e) => (
              <div key={e.degree} className="bg-ink-950 p-6 lg:p-8">
                <div className="font-mono text-xs text-bone-300 mb-2">
                  {e.year}
                </div>
                <h4 className="display-xl text-xl text-bone-50 mb-1">
                  {e.degree}
                </h4>
                <p className="text-bone-200 text-sm">{e.school}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
