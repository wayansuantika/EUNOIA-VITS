import Image from "next/image";
import { ProductDetails, createWhatsAppLink } from "@/app/lib/products";
import SinglePackPreview from "@/app/components/SinglePackPreview";

type ProductPageProps = {
  product: ProductDetails;
};

const usageMomentsBySlug: Record<ProductDetails["slug"], string[]> = {
  vitality: [
    "Before training sessions or demanding workouts",
    "When you need high-output focus for deep work",
    "Before social moments where confidence and energy matter",
  ],
  unwind: [
    "After high-stress afternoons to reset your baseline",
    "Evening wind-down without heavy sedation",
    "Low-stimulus work sessions requiring calm focus",
  ],
  afterglow: [
    "Morning recovery after late nights or social weekends",
    "Days when mental fog and fatigue feel elevated",
    "Any reset block where hydration and clarity are priorities",
  ],
  "cellular-energy": [
    "Daily long-term cellular support routine",
    "Periods of sustained workload and mental demand",
    "Wellness stacks focused on healthy aging and energy metabolism",
  ],
  "total-defense": [
    "Daily baseline immune and micronutrient support",
    "High-travel or high-exposure routines",
    "Periods of reduced sleep or heavy schedule load",
  ],
  "zen-matrix": [
    "Stress-heavy weeks with elevated tension",
    "Evening decompression after intense workdays",
    "Daily cortisol-management support plans",
  ],
};

const singlePackImageBySlug: Partial<Record<ProductDetails["slug"], string>> = {
  "cellular-energy": "/products/vitality-single-pack.png",
  "total-defense": "/products/afterglow-single-pack.png",
  "zen-matrix": "/products/unwind-single-pack.png",
};

export default function ProductPage({ product }: ProductPageProps) {
  const usageMoments = usageMomentsBySlug[product.slug];
  const singlePackImage = singlePackImageBySlug[product.slug];

  return (
    <div className="space-y-10">
      <section className="card-surface relative overflow-hidden rounded-3xl p-8 sm:p-10">
        <div className={`absolute left-0 top-0 h-1 w-full bg-linear-to-r ${product.gradient}`} />
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">{product.state}</p>
            <h1 className="mt-3 text-4xl font-semibold leading-tight sm:text-5xl">{product.name}</h1>
            <p className="mt-3 text-base font-medium text-foreground/90">{product.shortLabel}</p>
            <p className="mt-5 text-lg text-muted-foreground">{product.functionLine}</p>
            <p className="mt-2 text-base leading-relaxed text-muted-foreground">{product.tagline}</p>
            <p className="mt-5 text-base leading-relaxed">{product.description}</p>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {product.ingredients.length} Active Ingredients
              </span>
              {product.base.length > 0 && (
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {product.base.length} Base Components
                </span>
              )}
              {product.format && (
                <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {product.format}
                </span>
              )}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={createWhatsAppLink(product.orderText)}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex rounded-full px-7 py-3 text-sm font-semibold text-black bg-linear-to-r ${product.gradient} transition hover:opacity-90`}
              >
                Order via WhatsApp
              </a>

              {product.price && (
                <span className="rounded-full border border-white/15 bg-white/8 px-4 py-2 text-base font-bold text-foreground">
                  {product.price}
                </span>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative flex justify-center rounded-3xl border border-white/10 bg-black/20 px-4 py-8">
              <div className="absolute inset-0 rounded-3xl opacity-60 blur-3xl" style={{ backgroundColor: product.glow }} />
              <Image
                src={product.image}
                alt={product.name}
                width={360}
                height={520}
                className="relative h-auto w-62.5 drop-shadow-[0_16px_44px_rgba(0,0,0,0.45)] sm:w-75"
                priority
              />
            </div>

            {singlePackImage && (
              <div className="rounded-3xl border border-white/10 bg-black/15 p-4 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Inside the Pack</p>
                <SinglePackPreview image={singlePackImage} name={product.name} />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        <article className="card-surface rounded-3xl p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Core Benefit</p>
          <h2 className="mt-3 text-xl font-semibold">{product.benefitTitle}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.benefitBody}</p>
        </article>
        <article className="card-surface rounded-3xl p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Designed For</p>
          <h3 className="mt-3 text-xl font-semibold">{product.state}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.functionLine}</p>
        </article>
        <article className="card-surface rounded-3xl p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Formula Snapshot</p>
          <h3 className="mt-3 text-xl font-semibold">{product.shortLabel}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Balanced with {product.ingredients.length} active ingredient{product.ingredients.length > 1 ? "s" : ""}
            {product.base.length > 0 ? ` and ${product.base.length} base component${product.base.length > 1 ? "s" : ""}.` : "."}
          </p>
        </article>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="card-surface rounded-3xl p-8">
          <h3 className="text-xl font-semibold">Active Ingredients</h3>
          <p className="mt-2 text-sm text-muted-foreground">Clinically meaningful compounds driving the formula outcome.</p>
          <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
            {product.ingredients.map((ingredient) => (
              <li key={ingredient} className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/15 px-4 py-3">
                <span className={`mt-1.5 h-2 w-2 rounded-full bg-linear-to-r ${product.gradient} shrink-0`} />
                <span>{ingredient}</span>
              </li>
            ))}
          </ul>
        </div>

        {product.base.length > 0 && (
          <div className="card-surface rounded-3xl p-8">
            <h3 className="text-xl font-semibold">Base Formula</h3>
            <p className="mt-2 text-sm text-muted-foreground">Functional supporting ingredients that shape delivery and feel.</p>
            <ul className="mt-5 space-y-3 text-sm text-muted-foreground">
              {product.base.map((ingredient) => (
                <li key={ingredient} className="flex items-start gap-3 rounded-xl border border-white/10 bg-black/15 px-4 py-3">
                  <span className={`mt-1.5 h-2 w-2 rounded-full bg-linear-to-r ${product.gradient} shrink-0`} />
                  <span>{ingredient}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section className="card-surface rounded-3xl p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-2xl font-semibold">Best Moments to Use {product.name}</h3>
          <span className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            State: {product.state}
          </span>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {usageMoments.map((moment) => (
            <div key={moment} className="rounded-2xl border border-white/10 bg-black/15 p-5">
              <p className="text-sm leading-relaxed text-muted-foreground">{moment}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="card-surface rounded-3xl p-8 sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">Ready to Order</p>
        <h3 className="mt-3 text-3xl font-semibold">Get {product.name} via WhatsApp</h3>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Open WhatsApp, confirm quantity and delivery location, and we&apos;ll process your order directly.
        </p>
        <a
          href={createWhatsAppLink(product.orderText)}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-6 inline-flex rounded-full px-7 py-3 text-sm font-semibold text-black bg-linear-to-r ${product.gradient} transition hover:opacity-90`}
        >
          Order {product.name}
        </a>
      </section>
    </div>
  );
}
