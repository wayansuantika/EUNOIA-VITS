"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { ProductDetails, createWhatsAppLink } from "@/app/lib/products";

type ProductCardProps = {
  product: ProductDetails;
};

export default function ProductCard({ product }: ProductCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <article
      ref={cardRef}
      className="card-surface group relative overflow-hidden rounded-3xl transition duration-500 hover:scale-[1.02] hover:shadow-[0_8px_32px_rgba(180,106,255,0.15)]"
    >
      <div className={`h-1.5 w-full bg-gradient-to-r ${product.gradient}`} />
      <div className="space-y-4 p-6">
        <div className="relative flex justify-center">
          <Image
            src={product.image}
            alt={product.name}
            width={320}
            height={480}
            className="mx-auto h-[260px] w-auto object-contain transition duration-500 group-hover:scale-105"
          />
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.14em] text-muted-foreground">{product.state}</p>
          <h3 className="mt-2 text-2xl font-semibold">{product.name}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{product.shortLabel}</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link
            href={`/${product.slug}`}
            className="rounded-full border border-white/15 px-5 py-3 text-center text-sm font-semibold transition hover:border-white/30"
          >
            View Details
          </Link>
          <a
            href={createWhatsAppLink(product.orderText)}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full px-5 py-3 text-center text-sm font-semibold text-black bg-gradient-to-r ${product.gradient}`}
          >
            Order Now
          </a>
        </div>
      </div>
    </article>
  );
}
