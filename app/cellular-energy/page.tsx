import { Metadata } from "next";
import ProductPage from "@/app/components/ProductPage";
import { productBySlug } from "@/app/lib/products";
import { generateProductMetadata } from "@/app/lib/metadata";

export const metadata: Metadata = generateProductMetadata(productBySlug["cellular-energy"]);

export default function CellularEnergyPage() {
  return <ProductPage product={productBySlug["cellular-energy"]} />;
}
