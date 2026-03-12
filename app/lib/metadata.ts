import { Metadata } from "next";
import { ProductDetails } from "@/app/lib/products";

export function generateProductMetadata(product: ProductDetails): Metadata {
  const title = `${product.name} | EUNOIA VITS`;
  const description = product.description;
  const keywords = product.seoKeywords.join(", ");

  return {
    title,
    description,
    keywords,
    openGraph: {
      title,
      description,
      images: [
        {
          url: product.image,
          width: 360,
          height: 520,
          alt: product.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [product.image],
    },
  };
}

export const siteMetadata = {
  home: {
    title: "EUNOIA VITS | Functional Drinks for How You Want to Feel",
    description:
      "Science-backed functional drinks designed to change your state. Choose Energy, Relaxation, or Recovery.",
    keywords: "functional vitamin drink, energy drink, wellness supplements",
  },
  shop: {
    title: "Shop | EUNOIA VITS",
    description: "Browse our complete collection of functional drinks and gummy supplements.",
    keywords: "buy functional drinks, supplements shop, wellness products",
  },
  science: {
    title: "Science | EUNOIA VITS",
    description: "Learn about clinically meaningful doses and ingredient science behind EUNOIA VITS.",
    keywords: "supplement science, ingredient research, clinical dosages",
  },
  about: {
    title: "About | EUNOIA VITS",
    description: "Functional drinks for three daily states: Energy, Relaxation, and Recovery.",
    keywords: "about us, brand mission, functional wellness",
  },
  contact: {
    title: "Contact | EUNOIA VITS",
    description: "Order via WhatsApp and connect with us directly.",
    keywords: "contact, order, customer support",
  },
};
