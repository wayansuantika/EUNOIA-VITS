import { Metadata } from "next";
import ProductPage from "@/app/components/ProductPage";
import { productBySlug } from "@/app/lib/products";
import { generateProductMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = generateProductMetadata(productBySlug["zen-matrix"]);

export default function ZenMatrixPage() {
  return <ProductPage product={productBySlug["zen-matrix"]} />;
}
