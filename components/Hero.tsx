"use client";

import { profile, metrics } from "@/lib/data";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative min-h-screen pt-32 pb-20 overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-60" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-ink-950 pointer-events-none" />

      {/* Decorative axis lines */}
      <div className="absolute top-32 left-0 right-0 h-px bg-ink-700/60" />
      <div className="absolute bottom-40 left-0 right-0 h-px bg-ink-700/60" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Status row */}
        <div
          className="reveal flex items-center justify-between mb-16"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex items-center gap-3">
            <span className="signal-dot animate-pulse-soft" />
            <span className="mono-tag">{profile.status.label}</span>
          </div>
          <span className="mono-tag hidden sm:inline">
            {profile.location} · 42°N 83°W
          </span>
        </div>

        {/* Mega heading */}
        <div className="grid grid-cols-12 gap-4 mb-12">
          <div className="col-span-12 lg:col-span-10">
            <h1
              className="reveal display-xl text-[14vw] sm:text-[12vw] lg:text-[9.5vw] xl:text-[140px]"
              style={{ animationDelay: "0.2s" }}
            >
              Pipelines that <em className="text-bone-300">don&rsquo;t</em>
              <br />
              <span className="inline-flex items-baseline gap-4">
                page you at
                <span className="font-mono text-signal text-[40%] -translate-y-2 inline-block">
                  03:00
                </span>
              </span>
            </h1>
          </div>
        </div>

        {/* Sub & meta row */}
        <div className="grid grid-cols-12 gap-6 mb-20">
          <div
            className="col-span-12 lg:col-span-5 reveal"
            style={{ animationDelay: "0.4s" }}
          >
            <p className="text-bone-200 text-lg leading-relaxed font-light">
              I&rsquo;m{" "}
              <span className="text-bone-50 font-medium">{profile.name}</span>
              &nbsp;— a {profile.role} who builds reliable lakehouse systems on
              Azure. Five years turning messy upstream sources into curated,
              trustworthy data products.
            </p>
          </div>

          <div
            className="col-span-12 lg:col-span-3 lg:col-start-7 reveal"
            style={{ animationDelay: "0.5s" }}
          >
            <div className="flex flex-col gap-2">
              <span className="mono-tag">// current</span>
              <p className="text-bone-100 text-sm">
                Owning the curated SQL & lakehouse layer at{" "}
                <span className="text-bone-50">Marketplace Homes</span>.
              </p>
            </div>
          </div>

          <div
            className="col-span-12 lg:col-span-3 lg:col-start-10 reveal"
            style={{ animationDelay: "0.6s" }}
          >
            <div className="flex flex-col gap-3">
              <a
                href="#work"
                className="group inline-flex items-center justify-between gap-3 px-5 h-12 bg-bone-50 text-ink-950 hover:bg-signal transition-colors"
              >
                <span className="font-mono text-xs uppercase tracking-[0.15em]">
                  see the work
                </span>
                <ArrowDownRight
                  size={16}
                  className="group-hover:rotate-45 transition-transform"
                />
              </a>
              <a
                href={profile.socials.email}
                className="group inline-flex items-center justify-between gap-3 px-5 h-12 border border-ink-600 hover:border-bone-50 transition-colors"
              >
                <span className="font-mono text-xs uppercase tracking-[0.15em]">
                  get in touch
                </span>
                <ArrowUpRight
                  size={16}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Pipeline visualization */}
        <div
          className="reveal mb-20 hidden md:block"
          style={{ animationDelay: "0.7s" }}
        >
          <PipelineSchematic />
        </div>

        {/* Metrics */}
        <div
          className="reveal grid grid-cols-2 lg:grid-cols-4 gap-px bg-ink-700 border-t border-ink-700"
          style={{ animationDelay: "0.85s" }}
        >
          {metrics.map((m) => (
            <div
              key={m.label}
              className="bg-ink-950 py-8 px-4 lg:px-6"
            >
              <div className="display-xl text-5xl lg:text-6xl text-bone-50 mb-2">
                {m.value}
              </div>
              <div className="mono-tag">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PipelineSchematic() {
  const nodes = [
    { label: "REST API", x: 4 },
    { label: "On-prem SQL", x: 24 },
    { label: "JSON Events", x: 44 },
  ];

  return (
    <div className="relative w-full">
      <div className="flex items-center justify-between mb-3">
        <span className="mono-tag">// flow.dag</span>
        <span className="mono-tag">orchestrator: ADF</span>
      </div>
      <div className="border border-ink-700 bg-ink-900/40 backdrop-blur-sm p-6 relative overflow-hidden">
        <div className="absolute inset-0 grid-bg-fine opacity-50" />
        <svg
          viewBox="0 0 1000 160"
          className="w-full h-32 relative"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient id="flow" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#7dd3a0" stopOpacity="0" />
              <stop offset="50%" stopColor="#7dd3a0" stopOpacity="1" />
              <stop offset="100%" stopColor="#7dd3a0" stopOpacity="0" />
              <animate
                attributeName="x1"
                values="-0.5;1;1"
                dur="3s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="x2"
                values="0;1.5;1.5"
                dur="3s"
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>

          {/* Source nodes (left) */}
          {nodes.map((n, i) => (
            <g key={n.label} transform={`translate(40, ${20 + i * 45})`}>
              <rect
                width="140"
                height="32"
                fill="#13161c"
                stroke="#262a35"
              />
              <text
                x="12"
                y="20"
                fill="#a8a191"
                fontFamily="JetBrains Mono"
                fontSize="11"
              >
                {n.label}
              </text>
              <circle cx="140" cy="16" r="3" fill="#7dd3a0" />
            </g>
          ))}

          {/* Connecting lines to bronze */}
          {[0, 1, 2].map((i) => (
            <path
              key={i}
              d={`M 180 ${36 + i * 45} L 320 80`}
              fill="none"
              stroke="#3a4050"
              strokeWidth="1"
            />
          ))}
          {[0, 1, 2].map((i) => (
            <path
              key={`flow-${i}`}
              d={`M 180 ${36 + i * 45} L 320 80`}
              fill="none"
              stroke="url(#flow)"
              strokeWidth="1.5"
            />
          ))}

          {/* Bronze */}
          <g transform="translate(320, 64)">
            <rect width="120" height="32" fill="#1c2029" stroke="#7a7468" />
            <text
              x="60"
              y="20"
              fill="#a8a191"
              fontFamily="JetBrains Mono"
              fontSize="11"
              textAnchor="middle"
            >
              bronze
            </text>
          </g>

          <line
            x1="440"
            y1="80"
            x2="540"
            y2="80"
            stroke="#3a4050"
            strokeWidth="1"
          />
          <line
            x1="440"
            y1="80"
            x2="540"
            y2="80"
            stroke="url(#flow)"
            strokeWidth="1.5"
          />

          {/* Silver */}
          <g transform="translate(540, 64)">
            <rect width="120" height="32" fill="#1c2029" stroke="#a8a191" />
            <text
              x="60"
              y="20"
              fill="#d8d2c2"
              fontFamily="JetBrains Mono"
              fontSize="11"
              textAnchor="middle"
            >
              silver
            </text>
          </g>

          <line
            x1="660"
            y1="80"
            x2="760"
            y2="80"
            stroke="#3a4050"
            strokeWidth="1"
          />
          <line
            x1="660"
            y1="80"
            x2="760"
            y2="80"
            stroke="url(#flow)"
            strokeWidth="1.5"
          />

          {/* Gold */}
          <g transform="translate(760, 64)">
            <rect
              width="120"
              height="32"
              fill="#13161c"
              stroke="#7dd3a0"
              strokeWidth="1.5"
            />
            <text
              x="60"
              y="20"
              fill="#7dd3a0"
              fontFamily="JetBrains Mono"
              fontSize="11"
              textAnchor="middle"
            >
              gold · BI
            </text>
          </g>

          {/* Endpoint dot */}
          <circle cx="940" cy="80" r="4" fill="#7dd3a0">
            <animate
              attributeName="r"
              values="3;6;3"
              dur="2s"
              repeatCount="indefinite"
            />
          </circle>
          <line
            x1="880"
            y1="80"
            x2="940"
            y2="80"
            stroke="#7dd3a0"
            strokeWidth="1.5"
            strokeDasharray="2 3"
          />
        </svg>

        <div className="flex justify-between mt-2 font-mono text-[10px] text-bone-300/70">
          <span>sources</span>
          <span>raw</span>
          <span>conformed</span>
          <span>curated</span>
          <span>consumers →</span>
        </div>
      </div>
    </div>
  );
}
