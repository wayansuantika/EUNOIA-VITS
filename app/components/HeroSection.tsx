"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { createWhatsAppLink, featuredProducts } from "@/app/lib/products";

const slides = featuredProducts;

export default function HeroSection() {
  const [index, setIndex] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setIndex((i) => (i + 1) % slides.length);
        setFading(false);
      }, 400);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const current = slides[index];

  return (
    <section className="card-surface relative overflow-hidden rounded-3xl px-8 py-12 sm:px-12">
      {/* dynamic background glow that follows the current product */}
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl transition-all duration-700"
        style={{ backgroundColor: current.glow }}
      />

      <div className="relative grid items-center gap-10 lg:grid-cols-2">
        {/* text side */}
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
            Functional Drinks
          </p>
          <h1 className="mt-4 text-4xl font-semibold leading-tight sm:text-5xl">
            Functional Drinks
            <br />
            For How You Want To Feel
          </h1>
          <p className="mt-5 max-w-xl text-base text-muted-foreground sm:text-lg">
            Science-backed blends designed to change your state.
          </p>
          <a
            href={createWhatsAppLink("Hi I want to order EUNOIA VITS")}
            target="_blank"
            rel="noopener noreferrer"
            className={`mt-8 inline-flex rounded-full bg-gradient-to-r px-7 py-3 text-sm font-semibold text-black transition-all duration-700 hover:opacity-90 ${current.gradient}`}
          >
            Order via WhatsApp
          </a>
        </div>

        {/* image slider */}
        <div className="relative flex flex-col items-center justify-center gap-5">
          {/* product image */}
          <div
            className={`relative flex justify-center transition-all duration-300 ${fading ? "opacity-0 translate-y-2" : "opacity-100 translate-y-0"}`}
          >
            <Image
              key={current.slug}
              src={current.image}
              alt={current.name}
              width={340}
              height={520}
              className="relative h-auto w-[220px] sm:w-[260px] lg:w-[300px]"
              priority
            />
          </div>

          {/* product label */}
          <div
            className={`text-center transition-all duration-300 ${fading ? "opacity-0" : "opacity-100"}`}
          >
            <p className={`text-xs font-semibold uppercase tracking-[0.16em] bg-gradient-to-r bg-clip-text text-transparent ${current.gradient}`}>
              {current.state}
            </p>
            {/*<p className="mt-1 text-sm text-muted-foreground">{current.tagline.split(".")[0]}.</p>*/}
          </div>

          {/* dot indicators */}
          <div className="flex items-center gap-2">
            {slides.map((s, i) => (
              <button
                key={s.slug}
                onClick={() => { setFading(true); setTimeout(() => { setIndex(i); setFading(false); }, 400); }}
                aria-label={`Show ${s.name}`}
                className={`rounded-full transition-all duration-300 ${i === index ? "h-2 w-6 bg-foreground" : "h-2 w-2 bg-white/25 hover:bg-white/50"}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
