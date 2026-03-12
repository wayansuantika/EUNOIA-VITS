import type { Metadata } from "next";
import { createWhatsAppLink } from "@/app/lib/products";
import { siteMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = {
  title: siteMetadata.contact.title,
  description: siteMetadata.contact.description,
  keywords: siteMetadata.contact.keywords,
};

const orderProducts = [
  { name: "Vitality", label: "Energy & Blood Flow", gradient: "from-[#8A5CFF] to-[#FF5C5C]", order: "Hi I want to order EUNOIA VITALITY" },
  { name: "Unwind", label: "Relaxation & Calm Focus", gradient: "from-[#FF3F86] to-[#63E6E2]", order: "Hi I want to order EUNOIA UNWIND" },
  { name: "Afterglow", label: "Recovery & Brain Clarity", gradient: "from-[#A3FF3B] to-[#FF8A00]", order: "Hi I want to order EUNOIA AFTERGLOW" },
  { name: "Cellular Energy", label: "NAD+ Boosting Gummies", gradient: "from-[#8A5CFF] to-[#B46AFF]", order: "Hi I want to order EUNOIA CELLULAR ENERGY" },
  { name: "Total Defense", label: "Immune Support Gummies", gradient: "from-[#FFD35A] to-[#FF5C5C]", order: "Hi I want to order EUNOIA TOTAL DEFENSE" },
  { name: "Zen Matrix", label: "Cortisol Control Gummies", gradient: "from-[#FF3F86] to-[#C4A6FF]", order: "Hi I want to order EUNOIA ZEN MATRIX" },
];

const faqs = [
  {
    q: "How do I place an order?",
    a: "Click any \"Order via WhatsApp\" button. It opens a pre-filled message to our WhatsApp Business number. Confirm your product, quantity, and delivery address and we\u2019ll process your order promptly.",
  },
  {
    q: "Where do you deliver?",
    a: "We currently deliver within Indonesia. Shipping times and costs depend on your location and will be confirmed with you via WhatsApp before payment.",
  },
  {
    q: "Are these products safe to take daily?",
    a: "All EUNOIA VITS formulas use well-studied ingredients at commonly used dose ranges. If you have a medical condition or take prescription medication, consult your healthcare provider before starting any supplement regimen.",
  },
  {
    q: "Can I take multiple products?",
    a: "Yes. Vitality, Unwind, and Afterglow are situational drinks — take the one that matches your current need. Gummy supplements (Cellular Energy, Total Defense, Zen Matrix) can be taken daily.",
  },
  {
    q: "What\u2019s your return policy?",
    a: "If there\u2019s a quality issue with your order, contact us on WhatsApp and we\u2019ll resolve it. We stand behind our products.",
  },
];

const steps = [
  {
    step: "01",
    title: "Choose a product",
    body: "Pick the state you want — Energy, Relaxation, Recovery — or choose a gummy supplement from the list above.",
  },
  {
    step: "02",
    title: "Tap Order via WhatsApp",
    body: "A pre-filled message opens in WhatsApp. Confirm your product, quantity, and delivery address directly with us.",
  },
  {
    step: "03",
    title: "We confirm and ship",
    body: "We confirm your order, provide a total including shipping, and dispatch once payment is received. Fast and direct.",
  },
];

export default function ContactPage() {
  const generalLink = createWhatsAppLink(
    "Hi, I want to order:\n\nProduct:\nQuantity:\nDelivery location:"
  );

  return (
    <div className="space-y-16 pb-16">
      {/* Hero */}
      <section className="card-surface rounded-3xl p-8 sm:p-14">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Contact & Orders
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
          Order directly.{" "}
          <span className="bg-linear-to-r from-[#FF3F86] via-[#C4A6FF] to-[#63E6E2] bg-clip-text text-transparent">
            No checkout friction.
          </span>
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground">
          All purchases are handled via WhatsApp Business. Select a product below to open a
          pre-filled order message, or tap the button to send a general enquiry. We respond
          promptly during business hours.
        </p>
        <a
          href={generalLink}
          target="_blank"
          rel="noopener noreferrer"
          className="gradient-unwind mt-8 inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-black transition-opacity hover:opacity-90"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.118 1.528 5.852L0 24l6.335-1.502A11.96 11.96 0 0 0 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 0 1-5.013-1.372l-.36-.214-3.727.883.938-3.629-.235-.373A9.818 9.818 0 0 1 2.182 12C2.182 6.573 6.573 2.182 12 2.182c5.426 0 9.818 4.391 9.818 9.818 0 5.426-4.392 9.818-9.818 9.818z" />
          </svg>
          Open WhatsApp
        </a>
      </section>

      {/* Order by product */}
      <section>
        <div className="mb-6 flex items-center gap-3">
          <span className="h-1 w-8 rounded-full bg-linear-to-r from-[#8A5CFF] via-[#FF3F86] to-[#A3FF3B]" />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Order by Product
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {orderProducts.map((p) => (
            <a
              key={p.name}
              href={createWhatsAppLink(p.order)}
              target="_blank"
              rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/3 px-5 py-4 transition-all duration-200 hover:border-white/20 hover:bg-white/6"
            >
              <div>
                <p className="text-xs text-muted-foreground">{p.label}</p>
                <p className={`mt-0.5 text-sm font-semibold bg-linear-to-r ${p.gradient} bg-clip-text text-transparent`}>
                  {p.name}
                </p>
              </div>
              <span className="text-muted-foreground transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section>
        <div className="mb-6 flex items-center gap-3">
          <span className="h-1 w-8 rounded-full bg-linear-to-r from-[#FF3F86] to-[#63E6E2]" />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            How It Works
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {steps.map((s) => (
            <div key={s.step} className="rounded-2xl border border-white/10 bg-white/3 p-6">
              <p className="bg-linear-to-r from-[#8A5CFF] to-[#FF3F86] bg-clip-text text-3xl font-bold text-transparent">
                {s.step}
              </p>
              <h3 className="mt-3 text-sm font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section>
        <div className="mb-6 flex items-center gap-3">
          <span className="h-1 w-8 rounded-full bg-linear-to-r from-[#A3FF3B] to-[#FF8A00]" />
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Frequently Asked
          </p>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <div key={f.q} className="rounded-2xl border border-white/10 bg-white/3 p-6">
              <h3 className="text-sm font-semibold text-foreground">{f.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram */}
      <section className="card-surface rounded-3xl p-8 sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          Follow Along
        </p>
        <h2 className="mt-3 text-2xl font-semibold">
          Stay connected on{" "}
          <span className="bg-linear-to-r from-[#FF3F86] to-[#C4A6FF] bg-clip-text text-transparent">
            Instagram
          </span>
        </h2>
        <p className="mt-3 text-sm text-muted-foreground">
          Product updates, ingredient breakdowns, and state-of-the-day content.
        </p>
        <a
          href="https://instagram.com/eunoia.vits"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-white/30 hover:bg-white/5"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
          </svg>
          @eunoia.vits
        </a>
      </section>
    </div>
  );
}
