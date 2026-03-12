"use client";

import ProductCard from "@/app/components/ProductCard";
import { featuredProducts } from "@/app/lib/products";
import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function StateSelector() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = sectionRef.current?.querySelectorAll("article");
    if (!cards) return;

    gsap.fromTo(
      cards,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.6,
        stagger: 0.12,
        delay: 0.2,
        ease: "power2.out",
      }
    );
  }, []);

  return (
    <section ref={sectionRef}>
      <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">Choose Your State</p>
      <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">How do you want to feel?</h2>
      <div className="mt-8 grid gap-5 md:grid-cols-3">
        {featuredProducts.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </div>
    </section>
  );
}
