import { Metadata } from "next";
import ProductCard from "@/app/components/ProductCard";
import { products } from "@/app/lib/products";
import { siteMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = {
  title: siteMetadata.shop.title,
  description: siteMetadata.shop.description,
  keywords: siteMetadata.shop.keywords,
};

const drinks = products.filter(p => p.isFeatured);
const gummies = products.filter(p => !p.isFeatured);

export default function ShopPage() {
  return (
    <div className="space-y-16">
      {/* Functional Drinks */}
      <section>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Functional Drinks
            </p>
            <h1 className="mt-3 text-4xl font-semibold sm:text-5xl">
              Choose Your State
            </h1>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">
            {drinks.length} products
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {drinks.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>

      <div className="border-t border-white/10" />

      {/* Gummy Supplements */}
      <section>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Gummy Supplements
            </p>
            <h2 className="mt-3 text-4xl font-semibold sm:text-5xl">
              Daily Wellness
            </h2>
          </div>
          <p className="hidden text-sm text-muted-foreground sm:block">
            {gummies.length} products
          </p>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gummies.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
