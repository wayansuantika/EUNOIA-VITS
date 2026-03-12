"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const lifestyleCards = [
  {
    title: "Gym Performance",
    headline: "Power when output matters",
    body: "Support blood flow, stamina, and confident energy for training sessions, heavy days, and moments that call for intensity.",
    href: "/vitality",
    label: "Vitality",
    accent: "text-[#C4A6FF]",
    border: "border-[#8A5CFF]/25",
    gradient: "from-black/15 via-black/30 to-[#120f19]",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1200&q=80",
    alt: "Athlete training in a gym",
  },
  {
    title: "Recovery Mornings",
    headline: "Clear the fog faster",
    body: "Hydration-led recovery and cognitive reset for mornings after demanding nights, travel, social weekends, or burnout-heavy weeks.",
    href: "/afterglow",
    label: "Afterglow",
    accent: "text-[#D6FF7E]",
    border: "border-[#A3FF3B]/25",
    gradient: "from-black/15 via-black/30 to-[#17190d]",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1200&q=80",
    alt: "Morning recovery scene with coffee and sunlight",
  },
  {
    title: "Relaxation At Home",
    headline: "Calm without switching off",
    body: "Smooth tension, settle the nervous system, and stay present without the dullness of sedation or sugar-heavy evening drinks.",
    href: "/unwind",
    label: "Unwind",
    accent: "text-[#FF92BA]",
    border: "border-[#FF3F86]/25",
    gradient: "from-black/15 via-black/30 to-[#1a0e16]",
    image:
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    alt: "Relaxed home interior with soft evening light",
  },
  {
    title: "Work Productivity",
    headline: "Stay sharp through long blocks",
    body: "Built for founders, operators, and anyone balancing output with recovery. Cleaner energy, steadier focus, and better transitions between states.",
    href: "/cellular-energy",
    label: "Cellular Energy",
    accent: "text-[#8CEEEA]",
    border: "border-[#63E6E2]/25",
    gradient: "from-black/15 via-black/30 to-[#0d1718]",
    image:
      "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    alt: "Focused work setup in a modern office",
  },
];

export default function LifestyleSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | null>>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(Boolean);

      gsap.fromTo(
        cards,
        { opacity: 0, y: 48, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
          stagger: 0.12,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="card-surface rounded-3xl p-8 sm:p-10">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-muted-foreground">
        Lifestyle
      </p>

      <div className="mt-4 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <h2 className="text-4xl font-semibold leading-[1.02] sm:text-5xl">
            Feel Better.
            <br />
            <span className="bg-linear-to-r from-[#8A5CFF] to-[#FF5C5C] bg-clip-text text-transparent">
              Perform Better.
            </span>
            <br />
            <span className="bg-linear-to-r from-[#A3FF3B] to-[#FF8A00] bg-clip-text text-transparent">
              Recover Better.
            </span>
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            EUNOIA VITS is built for real moments, not abstract wellness claims. Training,
            pressure, long work blocks, social nights, recovery mornings. Each formula is made to
            support the state you actually need when life is moving.
          </p>
        </div>

        <div className="rounded-3xl border border-white/10 bg-black/20 p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-muted-foreground">
            Designed Around Daily States
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm font-medium text-foreground/85">
            <span className="rounded-full border border-white/10 px-3 py-1.5">Energy</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">Relaxation</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">Recovery</span>
            <span className="rounded-full border border-white/10 px-3 py-1.5">Daily Support</span>
          </div>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {lifestyleCards.map((card, index) => (
          <Link
            key={card.title}
            href={card.href}
            ref={(element) => {
              cardRefs.current[index] = element;
            }}
            className={`group block overflow-hidden rounded-3xl border bg-linear-to-br ${card.gradient} p-3 transition-transform duration-300 hover:-translate-y-1 ${card.border}`}
          >
            <div className="relative h-56 overflow-hidden rounded-[1.35rem]">
              <Image
                src={card.image}
                alt={card.alt}
                fill
                sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />
              <div className="absolute right-3 top-3">
                <span className="rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white">
                  {card.label}
                </span>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${card.accent}`}>
                  {card.title}
                </p>
                <h3 className="mt-1 max-w-[16ch] text-lg font-semibold leading-tight text-white sm:text-xl">
                  {card.headline}
                </h3>
              </div>
            </div>

            <div className="px-2 pb-2 pt-4">
              <p className="text-base leading-relaxed text-muted-foreground">{card.body}</p>
              <div className="mt-5 flex items-center justify-between text-base font-semibold text-foreground">
                <span>View product</span>
                <span className="transition-transform duration-300 group-hover:translate-x-1">-&gt;</span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}