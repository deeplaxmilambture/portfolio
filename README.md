# Deeplaxmi Lambture — Personal Portfolio

A premium, role-specific personal portfolio for **Deeplaxmi Lambture**, Data Engineer / Analytics Engineer with 5+ years building lakehouse systems on Azure across real estate, banking, and financial services.

The site is built around a single tagline — _"Pipelines that don't page you at 3 AM"_ — and is designed to communicate technical credibility to senior hiring managers within the first 5–10 seconds.

---

## Design Direction

The aesthetic is intentionally not a generic "developer portfolio." It draws from data-engineering visual language: terminal typography, schema diagrams, bronze→silver→gold lakehouse layers, and editorial display serifs.

- **Type pairing** — `Instrument Serif` for display, `JetBrains Mono` for system labels, `Inter Tight` for body
- **Palette** — `ink` (deep blue-black) base, `bone` warm off-white text, `signal` (mint green) as the single high-impact accent
- **Visual motifs** — animated SVG pipeline diagram in the hero, fine grid backgrounds, hatch breaks, monospaced section markers (`§01`, `§02`...), live "available" status pulse
- **Motion** — staggered hero reveal on load, expandable case-study accordions, a slow technology marquee, hover transitions on every interactive surface

## Sections

1. **Hero** — Tagline, status, animated pipeline schematic, hard metrics (1TB+ migrated, 99.8% accuracy, etc.)
2. **About** — Bio + three principle cards (philosophy of data engineering)
3. **Selected Work** — Three featured case studies with expandable Problem / Approach / Impact / Stack detail
4. **Experience** — Timeline of roles with quantified highlights and stack tags
5. **Stack** — Five categorized skill columns plus a marquee technology strip
6. **Contact** — Strong CTA, channels (email / LinkedIn / GitHub), location, availability status
7. **Footer** — Minimal, returns to top

## Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) with custom theme tokens
- [Lucide React](https://lucide.dev/) for icons

No environment variables, no external APIs, no database — pure static rendering.

---

## Local Setup

Requires **Node.js 18.17+** and npm.

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev

# 3. Open the site
# → http://localhost:3000
```

### Production build

```bash
npm run build
npm start
```

---

## Project Structure

```
deeplaxmi-portfolio/
├── app/
│   ├── globals.css          # Custom CSS variables, fonts, utilities
│   ├── layout.tsx           # Root layout + metadata
│   └── page.tsx             # Main page assembly
├── components/
│   ├── Nav.tsx              # Sticky top navigation
│   ├── Hero.tsx             # Hero + animated pipeline SVG
│   ├── About.tsx            # Bio + principles
│   ├── Work.tsx             # Expandable case studies
│   ├── Experience.tsx       # Role timeline
│   ├── Skills.tsx           # Stack grid + marquee
│   ├── Contact.tsx          # CTA + contact channels
│   ├── Footer.tsx           # Footer
│   └── SectionHeader.tsx    # Shared section header
├── lib/
│   └── data.ts              # All site content (single source)
├── public/                  # Static assets
├── package.json
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
└── tsconfig.json
```

All content — bio, projects, experience, skills — lives in `lib/data.ts`. Edit that one file to update the site.

---

## Customization

- **Colors** — Edit the `colors` block in `tailwind.config.js` and the matching CSS variables in `app/globals.css`
- **Typography** — Swap fonts in the `@import` line at the top of `globals.css` and update `fontFamily` in the Tailwind config
- **Content** — All copy, project metadata, skills, and experience live in `lib/data.ts`

---

## License

Personal portfolio — content is the property of Deeplaxmi Lambture. Code structure is free to reference.
