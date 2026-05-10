import { profile } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="border-t border-ink-700 py-10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-12 gap-4 items-end">
          <div className="col-span-6">
            <div className="font-mono text-[10px] uppercase tracking-[0.15em] text-bone-300 mb-2">
              EOF
            </div>
            <p className="font-mono text-xs text-bone-300">
              © {new Date().getFullYear()} {profile.name}. Built with Next.js,
              shipped with intent.
            </p>
          </div>
          <div className="col-span-6 text-right">
            <a
              href="#top"
              className="font-mono text-[10px] uppercase tracking-[0.15em] text-bone-300 hover:text-signal transition-colors link-underline"
            >
              ↑ back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
