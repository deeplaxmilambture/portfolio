import { profile } from "@/lib/data";
import { Mail, Linkedin, Github, ArrowUpRight, MapPin } from "lucide-react";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: profile.socials.email,
    primary: true,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "/in/deeplaxmilambture",
    href: profile.socials.linkedin,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "/deeplaxmilambture",
    href: profile.socials.github,
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative py-24 lg:py-40 border-t border-ink-700 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-6 mb-16">
          <div className="col-span-12 lg:col-span-2">
            <span className="mono-tag">§05 / CONTACT</span>
          </div>
          <div className="col-span-12 lg:col-span-10">
            <h2 className="display-xl text-6xl lg:text-9xl text-bone-50 leading-[0.92]">
              Got a pipeline that
              <br />
              <em className="text-signal">misbehaves?</em>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 lg:gap-10">
          <div className="col-span-12 lg:col-span-5 lg:col-start-3">
            <p className="text-bone-100 text-lg leading-relaxed mb-8">
              I&rsquo;m{" "}
              <span className="text-signal font-medium">currently open</span> to
              senior data engineering and analytics engineering roles —
              full-time, remote-friendly, US-based. I respond to every email
              within 24 hours.
            </p>

            <div className="flex items-center gap-2 text-bone-300 text-sm mb-12">
              <MapPin size={14} />
              <span className="font-mono text-xs">
                Detroit, MI · open to relocation
              </span>
            </div>

            <a
              href={profile.socials.email}
              className="group inline-flex items-center justify-between gap-4 w-full lg:w-auto px-8 h-16 bg-bone-50 text-ink-950 hover:bg-signal transition-colors"
            >
              <span className="display-xl text-3xl">Start a conversation</span>
              <ArrowUpRight
                size={28}
                className="group-hover:rotate-45 transition-transform duration-500"
              />
            </a>
          </div>

          <div className="col-span-12 lg:col-span-3 lg:col-start-9">
            <span className="mono-tag mb-4 block">// channels</span>
            <div className="space-y-px bg-ink-700">
              {channels.map((c) => (
                <a
                  key={c.label}
                  href={c.href}
                  target={c.label !== "Email" ? "_blank" : undefined}
                  rel={c.label !== "Email" ? "noopener noreferrer" : undefined}
                  className="bg-ink-950 hover:bg-ink-900 flex items-center gap-4 p-4 group transition-colors"
                >
                  <c.icon
                    size={16}
                    className="text-bone-300 group-hover:text-signal transition-colors"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="font-mono text-[10px] uppercase tracking-wider text-bone-300">
                      {c.label}
                    </div>
                    <div className="text-bone-50 text-sm truncate">
                      {c.value}
                    </div>
                  </div>
                  <ArrowUpRight
                    size={14}
                    className="text-bone-300 group-hover:text-signal group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
