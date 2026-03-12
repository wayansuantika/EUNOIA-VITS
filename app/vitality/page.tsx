import { Metadata } from "next";
import ProductPage from "@/app/components/ProductPage";
import { productBySlug } from "@/app/lib/products";
import { generateProductMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = generateProductMetadata(productBySlug.vitality);

export default function VitalityPage() {
  return <ProductPage product={productBySlug.vitality} />;
}
