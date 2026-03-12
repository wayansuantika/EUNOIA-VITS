import type { Metadata } from "next";
import { siteMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = {
  title: siteMetadata.about.title,
  description: siteMetadata.about.description,
  keywords: siteMetadata.about.keywords,
};

const values = [
  {
    title: "State-Led Design",
    body: "Most supplements are designed to be added to your routine. EUNOIA VITS is designed to change your state. Energy. Relaxation. Recovery. You pick where you want to go, and the formula takes you there.",
    icon: "◎",
  },
  {
    title: "Dose Transparency",
    body: "We publish every ingredient and every milligram. No proprietary blends, no hidden micro-doses. If it's in the formula, it's in there at a dose that has clinical support.",
    icon: "◈",
  },
  {
    title: "Clean Formulation",
    body: "No artificial stimulants, no junk fillers, no synthetic dyes. Bases are functional ingredients in their own right — coconut water, tart cherry, pomegranate, glycine — not just flavor carriers.",
    icon: "◇",
  },
  {
    title: "Premium Extracts",
    body: "Generic versions of popular adaptogens often have inconsistent potency. We use standardized, clinically-validated extracts: KSM-66 Ashwagandha, gelatinized Maca, chelated Magnesium Glycinate.",
    icon: "◆",
  },
];

const states = [
  {
    name: "Vitality",
    label: "Energy & Performance",
    description: "For training days, long work sessions, or any moment you need to be switched on. Nitric oxide support, testosterone-friendly adaptogens, and stamina-building compounds.",
    gradient: "from-[#8A5CFF] via-[#B46AFF] to-[#FF5C5C]",
    border: "border-[#8A5CFF]/30",
    href: "/vitality",
  },
  {
    name: "Unwind",
    label: "Relaxation & Calm Focus",
    description: "For stress-heavy evenings, high-anxiety days, or work sessions that need composure over stimulation. Cortisol down, clarity intact.",
    gradient: "from-[#FF3F86] via-[#C4A6FF] to-[#63E6E2]",
    border: "border-[#FF3F86]/30",
    href: "/unwind",
  },
  {
    name: "Afterglow",
    label: "Recovery & Brain Clarity",
    description: "For the morning after demanding nights or weeks. Liver support, anti-inflammatory botanicals, and neurotropic mushrooms to clear the fog and restore function.",
    gradient: "from-[#A3FF3B] via-[#FFD35A] to-[#FF8A00]",
    border: "border-[#A3FF3B]/30",
    href: "/afterglow",
  },
];

export default function AboutPage() {
  return (
    <div className="space-y-16 pb-16">
      {/* Mission */}
      <section className="card-surface rounded-3xl p-8 sm:p-14">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          About EUNOIA VITS
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Functional drinks for{" "}
          <span className="bg-linear-to-r from-[#8A5CFF] via-[#C4A6FF] to-[#63E6E2] bg-clip-text text-transparent">
            how you want to feel.
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
          EUNOIA comes from the Greek <em>εὔνοια</em> — meaning a well-disposed mind, a state of
          beautiful thinking. It&apos;s the word we chose because it describes exactly what we&apos;re
          trying to help people reach: a mental and physical state that feels good, functions well,
          and is arrived at cleanly.
        </p>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          We built EUNOIA VITS around a simple observation: most people don&apos;t want to manage a
          shelf of supplements. They want to feel a specific way — energized, calm, recovered — and
          they want a single product that credibly gets them there. That&apos;s the entire design brief.
        </p>
      </section>

      {/* Three States */}
      <section>
        <div className="mb-6 flex items-center gap-3">
          <span className="h-1 w-8 rounded-full bg-linear-to-r from-[#8A5CFF] via-[#FF3F86] to-[#A3FF3B]" />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Three States
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {states.map((s) => (
            <a
              key={s.name}
              href={s.href}
                className={`group block rounded-2xl border bg-white/3 p-6 transition-all duration-300 hover:bg-white/6 ${s.border}`}
            >
              <p className="mb-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {s.label}
              </p>
              <h2 className={`text-xl font-semibold bg-linear-to-r ${s.gradient} bg-clip-text text-transparent`}>
                {s.name}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                {s.description}
              </p>
              <p className={`mt-4 text-xs font-semibold bg-linear-to-r ${s.gradient} bg-clip-text text-transparent`}>
                See formula →
              </p>
            </a>
          ))}
        </div>
      </section>

      {/* Values */}
      <section>
        <div className="mb-6 flex items-center gap-3">
          <span className="h-1 w-8 rounded-full bg-linear-to-r from-[#8A5CFF] to-[#FF5C5C]" />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Our Principles
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl border border-white/10 bg-white/3 p-6">
              <span className="text-xl text-muted-foreground">{v.icon}</span>
              <h3 className="mt-3 text-base font-semibold text-foreground">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="card-surface rounded-3xl p-8 sm:p-12">
        <h2 className="text-2xl font-semibold leading-snug sm:text-3xl">
          Feel Better.{" "}
          <span className="bg-linear-to-r from-[#8A5CFF] to-[#B46AFF] bg-clip-text text-transparent">
            Perform Better.
          </span>{" "}
          <span className="bg-linear-to-r from-[#A3FF3B] to-[#FF8A00] bg-clip-text text-transparent">
            Recover Better.
          </span>
        </h2>
        <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          That&apos;s the only brief we work from. Every formula decision, every extract selection,
          every dose is evaluated against one question: does this credibly move someone toward
          their intended state? If the answer isn&apos;t yes, it doesn&apos;t belong in the bottle.
        </p>
      </section>
    </div>
  );
}
