import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Footer from "@/app/components/Footer";
import Navbar from "@/app/components/Navbar";
import WhatsAppButton from "@/app/components/WhatsAppButton";
import { siteMetadata } from "@/app/lib/metadata";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: siteMetadata.home.title,
  description: siteMetadata.home.description,
  keywords: siteMetadata.home.keywords,
  metadataBase: new URL("https://eunoiavits.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://eunoiavits.com",
    title: siteMetadata.home.title,
    description: siteMetadata.home.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteMetadata.home.title,
    description: siteMetadata.home.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        <div className="min-h-screen bg-background text-foreground">
          <Navbar />
          <main className="mx-auto w-full max-w-6xl px-6 pb-16 pt-8 sm:px-8 lg:px-10">
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
        </div>
      </body>
    </html>
  );
}
