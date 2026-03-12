import type { Metadata } from "next";
import { siteMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = {
  title: siteMetadata.science.title,
  description: siteMetadata.science.description,
  keywords: siteMetadata.science.keywords,
};

// ─── Ingredient data ─────────────────────────────────────────────────────────

const ingredients = [
  // ENERGY
  {
    name: "L-Citrulline",
    dose: "2000mg",
    category: "Energy",
    product: "Vitality",
    gradient: "from-[#8A5CFF] to-[#FF5C5C]",
    mechanism:
      "L-Citrulline is a non-essential amino acid that converts to L-Arginine in the kidneys, directly elevating nitric oxide (NO) synthesis. Unlike supplementing L-Arginine directly, citrulline bypasses first-pass hepatic metabolism, resulting in greater plasma arginine availability.",
    benefit:
      "Improved nitric oxide production means better vasodilation, increased blood flow to working muscles, reduced exercise fatigue, and enhanced oxygen delivery. Clinical trials at 2000–6000mg doses show measurable performance gains in endurance and strength output.",
  },
  {
    name: "L-Arginine",
    dose: "600mg",
    category: "Energy",
    product: "Vitality",
    gradient: "from-[#8A5CFF] to-[#FF5C5C]",
    mechanism:
      "L-Arginine is a semi-essential amino acid and a direct substrate for nitric oxide synthase (NOS), the enzyme responsible for producing nitric oxide in endothelial cells.",
    benefit:
      "Working synergistically with L-Citrulline, the 600mg dose extends the NO synthesis window after exercise onset. This dual-pathway approach supports sustained vascular expansion and nutrient delivery during peak performance periods.",
  },
  {
    name: "Tongkat Ali",
    dose: "400mg",
    category: "Energy",
    product: "Vitality",
    gradient: "from-[#8A5CFF] to-[#FF5C5C]",
    mechanism:
      "Tongkat Ali (Eurycoma longifolia) contains quassinoids and eurycomanone that interact with the hypothalamic-pituitary axis to support the body's natural testosterone production. It also reduces sex hormone-binding globulin (SHBG), freeing up bioavailable testosterone.",
    benefit:
      "Clinical studies at 200–400mg show significant improvements in free testosterone levels, libido, and stress resilience. EUNOIA VITS uses 400mg — the top of the clinically validated dose range — for measurable impact on energy, drive, and performance confidence.",
  },
  {
    name: "Gelatinized Maca",
    dose: "1500mg",
    category: "Energy",
    product: "Vitality",
    gradient: "from-[#8A5CFF] to-[#FF5C5C]",
    mechanism:
      "Gelatinized Maca (Lepidium meyenii) is a heat-processed form of the Andean root that removes starch content, increasing bioavailability of active compounds called macamides and macaenes. These modulate the endocannabinoid system and monoamine neurotransmitters.",
    benefit:
      "Traditional use and modern research support Maca's role in stamina, libido, and mood stability. Gelatinization improves tolerability and absorption versus raw powder. At 1500mg, it contributes to the sustained energy profile of Vitality without stimulant side effects.",
  },

  // RELAXATION
  {
    name: "Ashwagandha KSM-66",
    dose: "300mg",
    category: "Relaxation",
    product: "Unwind & Zen Matrix",
    gradient: "from-[#FF3F86] to-[#63E6E2]",
    mechanism:
      "KSM-66 is a patented, full-spectrum Ashwagandha root extract standardized to ≥5% withanolides — the active compounds responsible for its adaptogenic effects. It modulates the HPA (hypothalamic-pituitary-adrenal) axis, the central stress response system.",
    benefit:
      "Gold-standard clinical trials at 300–600mg show significant reductions in serum cortisol, self-reported stress scores, and anxiety. KSM-66 is the most researched Ashwagandha extract, with 24 published human clinical trials backing its efficacy for stress, sleep quality, and cognitive function.",
  },
  {
    name: "L-Theanine",
    dose: "200mg",
    category: "Relaxation",
    product: "Unwind",
    gradient: "from-[#FF3F86] to-[#63E6E2]",
    mechanism:
      "L-Theanine is a naturally occurring amino acid found in green tea that crosses the blood-brain barrier and promotes alpha-wave brain activity. It modulates GABA, serotonin, and dopamine — neurotransmitters associated with calm, focus, and mood.",
    benefit:
      "200mg L-Theanine produces a relaxed-but-alert state without drowsiness. Unlike sedatives, it doesn't impair reaction time or cognition. Research shows it reduces anxiety, improves sleep onset, and enhances focus quality — making it the ideal companion for evening wind-down or low-stimulus work sessions.",
  },
  {
    name: "Magnesium Glycinate",
    dose: "150mg",
    category: "Relaxation",
    product: "Unwind & Zen Matrix",
    gradient: "from-[#FF3F86] to-[#63E6E2]",
    mechanism:
      "Magnesium Glycinate is a chelated form where magnesium is bound to glycine for superior absorption. Magnesium is a cofactor in over 300 enzymatic reactions and plays a critical role in GABA receptor function and nervous system regulation.",
    benefit:
      "Deficiency in magnesium — extremely common in modern diets — is directly linked to anxiety, insomnia, and muscle tension. The glycinate form absorbs better and is gentler on the gut than oxide or citrate forms. At 150mg, it supports parasympathetic activation, easing physical tension alongside Ashwagandha and L-Theanine.",
  },
  {
    name: "Glycine",
    dose: "3000mg",
    category: "Relaxation",
    product: "Unwind",
    gradient: "from-[#FF3F86] to-[#63E6E2]",
    mechanism:
      "Glycine is the smallest amino acid and acts as an inhibitory neurotransmitter in the spinal cord and brainstem. It lowers core body temperature — a key physiological trigger for sleep onset — and has direct calming effects on the central nervous system.",
    benefit:
      "At 3000mg, glycine is clinically proven to improve sleep quality, reduce morning drowsiness, and ease nighttime anxiety. It also supports collagen synthesis and liver detoxification. As the base of Unwind, it provides the structural backbone for the entire relaxation formula.",
  },

  // RECOVERY
  {
    name: "Lion's Mane Mushroom",
    dose: "500mg",
    category: "Recovery",
    product: "Afterglow",
    gradient: "from-[#A3FF3B] to-[#FF8A00]",
    mechanism:
      "Lion's Mane (Hericium erinaceus) contains hericenones and erinacines that stimulate Nerve Growth Factor (NGF) synthesis — a protein essential for the growth and maintenance of neurons. It also reduces neuroinflammation and oxidative stress in brain tissue.",
    benefit:
      "Research shows Lion's Mane at 500mg improves memory, reduces brain fog, and supports cognitive recovery after mental fatigue or alcohol. In Afterglow's context, it targets the mental sluggishness and cognitive dullness experienced after demanding evenings — delivering a clearer, more functional morning.",
  },
  {
    name: "Milk Thistle",
    dose: "300mg",
    category: "Recovery",
    product: "Afterglow",
    gradient: "from-[#A3FF3B] to-[#FF8A00]",
    mechanism:
      "Milk Thistle (Silybum marianum) contains silymarin — a complex of flavonolignans with potent antioxidant and hepatoprotective properties. Silymarin stabilizes hepatocyte membranes, reduces oxidative stress in liver cells, and promotes regeneration of damaged liver tissue.",
    benefit:
      "With 300mg standardized silymarin extract, Milk Thistle supports efficient liver processing during metabolic recovery. After demanding nights, the liver is under elevated processing load — Milk Thistle helps restore enzyme balance and reduce oxidative burden for a cleaner metabolic reset.",
  },
  {
    name: "Turmeric",
    dose: "300mg",
    category: "Recovery",
    product: "Afterglow",
    gradient: "from-[#A3FF3B] to-[#FF8A00]",
    mechanism:
      "Turmeric's active compound, curcumin, is a potent modulator of NF-κB — the primary molecular switch for inflammatory gene expression. It also inhibits COX-2 enzymes and scavenges reactive oxygen species (ROS), addressing inflammation from multiple pathways simultaneously.",
    benefit:
      "Post-exertion and post-metabolic stress inflammation contributes significantly to fatigue and physical discomfort. At 300mg, Turmeric works alongside Milk Thistle to reduce systemic inflammation, ease physical tension, and support the body's natural recovery timeline. Combined with coconut water hydration, it creates a comprehensive recovery environment.",
  },
  {
    name: "NMN",
    dose: "250mg",
    category: "Cellular",
    product: "Cellular Energy",
    gradient: "from-[#8A5CFF] to-[#FF5C5C]",
    mechanism:
      "Nicotinamide Mononucleotide (NMN) is a direct precursor to NAD+ (nicotinamide adenine dinucleotide). NAD+ is a coenzyme present in every living cell, essential for energy metabolism, DNA repair, and longevity-related signaling pathways including sirtuins.",
    benefit:
      "NAD+ levels decline significantly with age. 250mg NMN has been shown in human trials to meaningfully elevate blood NAD+ levels within weeks, supporting cellular energy production, mitochondrial function, and markers associated with healthy aging. It is among the most researched longevity interventions.",
  },
  {
    name: "CoQ10",
    dose: "100mg",
    category: "Cellular",
    product: "Cellular Energy",
    gradient: "from-[#8A5CFF] to-[#FF5C5C]",
    mechanism:
      "Coenzyme Q10 (Ubiquinone) is a fat-soluble molecule that sits within the inner mitochondrial membrane, acting as an electron carrier in the electron transport chain — the final stage of ATP (energy) production.",
    benefit:
      "100mg CoQ10 is the standard clinical dose for cardiovascular support and mitochondrial health. It reduces oxidative stress in heart tissue, supports energy production at the cellular level, and synergizes with NMN to provide a comprehensive anti-aging energy stack in the Cellular Energy gummies.",
  },
];

// ─── Formula breakdown ────────────────────────────────────────────────────────

const formulas = [
  {
    name: "Vitality",
    state: "Energy",
    gradient: "from-[#8A5CFF] via-[#B46AFF] to-[#FF5C5C]",
    glow: "rgba(138,92,255,0.15)",
    stack: [
      { name: "L-Citrulline", dose: "2000mg" },
      { name: "L-Arginine", dose: "600mg" },
      { name: "Tongkat Ali", dose: "400mg" },
      { name: "Gelatinized Maca", dose: "1500mg" },
      { name: "Tart Cherry concentrate", dose: "Base" },
      { name: "Pomegranate concentrate", dose: "Base" },
    ],
  },
  {
    name: "Unwind",
    state: "Relaxation",
    gradient: "from-[#FF3F86] via-[#C4A6FF] to-[#63E6E2]",
    glow: "rgba(196,166,255,0.15)",
    stack: [
      { name: "Ashwagandha KSM-66", dose: "300mg" },
      { name: "L-Theanine", dose: "200mg" },
      { name: "Magnesium Glycinate", dose: "150mg" },
      { name: "Glycine", dose: "3000mg (Base)" },
    ],
  },
  {
    name: "Afterglow",
    state: "Recovery",
    gradient: "from-[#A3FF3B] via-[#FFD35A] to-[#FF8A00]",
    glow: "rgba(255,211,90,0.15)",
    stack: [
      { name: "Milk Thistle", dose: "300mg" },
      { name: "Turmeric", dose: "300mg" },
      { name: "Lion's Mane Mushroom", dose: "500mg" },
      { name: "Coconut Water", dose: "Base" },
      { name: "Liquid Maca Extract", dose: "Base" },
    ],
  },
  {
    name: "Cellular Energy",
    state: "NAD+ Boosting",
    gradient: "from-[#8A5CFF] via-[#B46AFF] to-[#FF5C5C]",
    glow: "rgba(138,92,255,0.15)",
    stack: [
      { name: "NMN", dose: "250mg" },
      { name: "CoQ10", dose: "100mg" },
    ],
  },
  {
    name: "Total Defense",
    state: "Immune Support",
    gradient: "from-[#FFD35A] via-[#FF8A00] to-[#FF5C5C]",
    glow: "rgba(255,211,90,0.15)",
    stack: [
      { name: "Vitamin C", dose: "Clinical dose" },
      { name: "Vitamin D3 + K2", dose: "Clinical dose" },
      { name: "Zinc", dose: "Clinical dose" },
      { name: "B-Complex", dose: "Clinical dose" },
    ],
  },
  {
    name: "Zen Matrix",
    state: "Cortisol Control",
    gradient: "from-[#FF3F86] via-[#C4A6FF] to-[#63E6E2]",
    glow: "rgba(196,166,255,0.15)",
    stack: [
      { name: "Ashwagandha KSM-66", dose: "Clinical dose" },
      { name: "Magnesium", dose: "Clinical dose" },
    ],
  },
];

const categoryColors: Record<string, string> = {
  Energy: "bg-linear-to-r from-[#8A5CFF] to-[#FF5C5C]",
  Relaxation: "bg-linear-to-r from-[#FF3F86] to-[#63E6E2]",
  Recovery: "bg-linear-to-r from-[#A3FF3B] to-[#FF8A00]",
  Cellular: "bg-linear-to-r from-[#8A5CFF] to-[#B46AFF]",
};

const categoryBorder: Record<string, string> = {
  Energy: "border-[#8A5CFF]/30",
  Relaxation: "border-[#FF3F86]/30",
  Recovery: "border-[#A3FF3B]/30",
  Cellular: "border-[#8A5CFF]/30",
};

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function SciencePage() {
  const grouped = {
    Energy: ingredients.filter((i) => i.category === "Energy"),
    Relaxation: ingredients.filter((i) => i.category === "Relaxation"),
    Recovery: ingredients.filter((i) => i.category === "Recovery"),
    Cellular: ingredients.filter((i) => i.category === "Cellular"),
  };

  return (
    <div className="space-y-20 pb-16">
      {/* ── Hero ── */}
      <section className="card-surface rounded-3xl p-8 sm:p-14">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          The Science
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Real Ingredients.{" "}
          <span className="bg-linear-to-r from-[#8A5CFF] via-[#C4A6FF] to-[#63E6E2] bg-clip-text text-transparent">
            Real Dosages.
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Every EUNOIA VITS formula is built on peer-reviewed research and dosed at levels that
          appear in clinical literature — not sprinkled in for label decoration. We list every
          ingredient and every milligram, because you deserve to know exactly what you&apos;re
          putting in your body.
        </p>

        {/* Three pillars */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            {
              title: "No Proprietary Blends",
              body: "Every ingredient and dose is listed openly. You never have to guess whether there's enough active compound to do anything.",
              icon: "⚗️",
            },
            {
              title: "Clinically Meaningful Doses",
              body: "We match research-backed dose ranges used in human clinical trials — not the micro-doses common in mass-market supplements.",
              icon: "📊",
            },
            {
              title: "Ingredient Transparency",
              body: "Every base ingredient, extract form, and standardization percentage is disclosed on our labels and on this page.",
              icon: "🔬",
            },
          ].map((p) => (
            <div
              key={p.title}
              className="rounded-2xl border border-white/10 bg-white/3 p-6"
            >
              <span className="text-2xl">{p.icon}</span>
              <h3 className="mt-3 text-sm font-semibold text-foreground">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Ingredient Deep-Dives ── */}
      {(["Energy", "Relaxation", "Recovery", "Cellular"] as const).map((cat) => (
        <section key={cat}>
          <div className="mb-6 flex items-center gap-3">
            <span
              className={`h-1 w-8 rounded-full ${categoryColors[cat]}`}
            />
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {cat === "Cellular" ? "Cellular Health" : cat}
            </p>
          </div>

          <div className="space-y-4">
            {grouped[cat].map((ing) => (
              <article
                key={ing.name}
                className={`rounded-2xl border bg-white/3 p-6 sm:p-8 ${categoryBorder[cat]}`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-lg font-semibold text-foreground">{ing.name}</h2>
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-bold text-white bg-linear-to-r ${ing.gradient}`}
                    >
                      {ing.dose}
                    </span>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-0.5 text-xs text-muted-foreground">
                    In {ing.product}
                  </span>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      How It Works
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {ing.mechanism}
                    </p>
                  </div>
                  <div>
                    <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      Why It&apos;s Here
                    </p>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {ing.benefit}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}

      {/* ── Formula Breakdown ── */}
      <section>
        <div className="mb-6 flex items-center gap-3">
          <span className="h-1 w-8 rounded-full bg-linear-to-r from-[#8A5CFF] via-[#FF3F86] to-[#A3FF3B]" />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Full Formula Breakdown
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {formulas.map((f) => (
            <div
              key={f.name}
              className="rounded-2xl border border-white/10 p-6"
              style={{ background: f.glow }}
            >
              <div className="mb-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                {f.state}
              </div>
              <h3
                className={`text-lg font-semibold bg-linear-to-r ${f.gradient} bg-clip-text text-transparent`}
              >
                {f.name}
              </h3>

              <ul className="mt-5 space-y-2">
                {f.stack.map((item) => (
                  <li key={item.name} className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{item.name}</span>
                    <span className="ml-3 shrink-0 text-xs font-semibold text-foreground/70">
                      {item.dose}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── Research Philosophy ── */}
      <section className="card-surface rounded-3xl p-8 sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Our Standard
        </p>
        <h2 className="mt-4 text-3xl font-semibold">
          If the research doesn&apos;t support it,{" "}
          <span className="bg-linear-to-r from-[#FF3F86] to-[#C4A6FF] bg-clip-text text-transparent">
            it doesn&apos;t go in.
          </span>
        </h2>
        <div className="mt-6 grid gap-6 text-sm leading-relaxed text-muted-foreground sm:grid-cols-2">
          <p>
            We do not use ingredients because they sound impressive on a label. Every compound in
            every formula has peer-reviewed human clinical trial data backing the dose we use.
            Extract forms are selected for proven bioavailability — KSM-66 over generic
            Ashwagandha, gelatinized Maca over raw powder, chelated Magnesium Glycinate over
            oxide.
          </p>
          <p>
            The supplement industry routinely hides under-dosed ingredients inside proprietary
            blend labels that list ingredients without amounts. EUNOIA VITS does the opposite —
            full transparency, open labeling, and formulas built to the dose that actually works.
            Nothing decorative. Nothing hidden.
          </p>
        </div>
      </section>
    </div>
  );
}
