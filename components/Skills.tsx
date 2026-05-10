import { skills } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 lg:py-32 border-t border-ink-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          index="04"
          kicker="STACK"
          title="The tools, in the order I reach for them."
          description="Opinionated about reliability, indifferent about hype. I pick what makes pipelines easier to debug at 3 AM."
        />

        <div className="grid grid-cols-12 gap-px bg-ink-700">
          {Object.entries(skills).map(([category, items], i) => (
            <div
              key={category}
              className="bg-ink-950 col-span-12 md:col-span-6 lg:col-span-4 p-6 lg:p-8 hover:bg-ink-900/40 transition-colors group"
            >
              <div className="flex items-baseline justify-between mb-6 pb-4 border-b border-ink-700">
                <h3 className="text-bone-50 text-base font-medium">
                  {category}
                </h3>
                <span className="font-mono text-[10px] text-bone-300">
                  /{String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 font-mono text-xs text-bone-100"
                  >
                    <span className="w-1 h-1 bg-signal-dim group-hover:bg-signal transition-colors" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Marquee strip of stack icons */}
        <div className="mt-16 -mx-6 lg:-mx-10 overflow-hidden border-y border-ink-700 py-6 hatch">
          <div className="bg-ink-950 -my-6 py-6">
            <div className="marquee-track">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-12 px-6 shrink-0">
                  {[
                    "AZURE_DATA_FACTORY",
                    "DATABRICKS",
                    "PYSPARK",
                    "AZURE_SQL",
                    "ADLS_GEN2",
                    "T-SQL",
                    "POWER_BI",
                    "SYNAPSE",
                    "PYTHON",
                    "DBT",
                    "AZURE_DEVOPS",
                    "GIT",
                  ].map((s) => (
                    <span
                      key={`${i}-${s}`}
                      className="font-mono text-2xl lg:text-4xl text-bone-300/40 hover:text-signal transition-colors whitespace-nowrap"
                    >
                      {s}
                      <span className="text-signal/40 ml-12">/</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
