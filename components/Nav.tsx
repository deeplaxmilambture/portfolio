"use client";

import { useEffect, useState } from "react";
import { profile } from "@/lib/data";

const links = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Stack" },
  { href: "#contact", label: "Contact" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-ink-950/80 backdrop-blur-xl border-b border-ink-700"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
        <a href="#top" className="flex items-center gap-3 group">
          <div className="relative w-8 h-8 flex items-center justify-center border border-ink-600 group-hover:border-signal transition-colors">
            <span className="font-mono text-[11px] tracking-tight">
              {profile.initials}
            </span>
            <span className="absolute -top-1 -right-1 signal-dot animate-pulse-soft" />
          </div>
          <div className="hidden sm:flex flex-col leading-none">
            <span className="text-sm font-medium tracking-tight">
              {profile.name.split(" ")[0]}
            </span>
            <span className="font-mono text-[10px] text-bone-300 mt-0.5">
              data_eng/v5.0
            </span>
          </div>
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="font-mono text-[11px] uppercase tracking-[0.15em] text-bone-300 hover:text-bone-50 link-underline transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href={profile.socials.email}
          className="hidden sm:inline-flex items-center gap-2 px-4 h-9 border border-ink-600 hover:border-signal hover:bg-ink-800/40 transition-all group"
        >
          <span className="signal-dot" />
          <span className="font-mono text-[11px] uppercase tracking-[0.15em] group-hover:text-signal transition-colors">
            available
          </span>
        </a>
      </div>
    </header>
  );
}
