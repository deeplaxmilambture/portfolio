import { profile, philosophy } from "@/lib/data";
import SectionHeader from "./SectionHeader";

export default function About() {
  return (
    <section id="about" className="relative py-24 lg:py-32 border-t border-ink-700">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <SectionHeader
          index="01"
          kicker="ABOUT"
          title="The boring discipline behind boring-good data."
        />

        <div className="grid grid-cols-12 gap-6 lg:gap-10 mb-24">
          <div className="col-span-12 lg:col-span-7 lg:col-start-3 space-y-6">
            {profile.bio.map((p, i) => (
              <p
                key={i}
                className="text-bone-100 text-lg lg:text-xl leading-[1.6] font-light"
              >
                {p}
              </p>
            ))}
          </div>
        </div>

        {/* Philosophy */}
        <div className="grid grid-cols-12 gap-6">
          <div className="col-span-12 lg:col-span-2">
            <span className="mono-tag">// principles</span>
          </div>
          <div className="col-span-12 lg:col-span-10 grid md:grid-cols-3 gap-px bg-ink-700">
            {philosophy.map((item) => (
              <div
                key={item.n}
                className="bg-ink-950 p-8 lg:p-10 hover:bg-ink-900 transition-colors group"
              >
                <div className="flex items-baseline justify-between mb-6">
                  <span className="font-mono text-xs text-bone-300">
                    {item.n}
                  </span>
                  <div className="w-8 h-px bg-ink-600 group-hover:bg-signal transition-colors" />
                </div>
                <h3 className="display-xl text-2xl lg:text-3xl mb-4 text-bone-50">
                  {item.title}
                </h3>
                <p className="text-bone-200 text-sm leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
