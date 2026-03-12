import { Metadata } from "next";
import ProductPage from "@/app/components/ProductPage";
import { productBySlug } from "@/app/lib/products";
import { generateProductMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = generateProductMetadata(productBySlug.afterglow);

export default function AfterglowPage() {
  return <ProductPage product={productBySlug.afterglow} />;
}
