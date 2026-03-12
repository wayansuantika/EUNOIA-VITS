import { Metadata } from "next";
import ProductPage from "@/app/components/ProductPage";
import { productBySlug } from "@/app/lib/products";
import { generateProductMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = generateProductMetadata(productBySlug["total-defense"]);

export default function TotalDefensePage() {
  return <ProductPage product={productBySlug["total-defense"]} />;
}
