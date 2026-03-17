"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/shop", label: "Shop" },
  { href: "/science", label: "Science" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="border-b border-white/10 bg-background/90 backdrop-blur">
      <nav className="mx-auto w-full max-w-6xl px-6 py-4 sm:px-8 lg:px-10">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center" onClick={() => setIsMenuOpen(false)}>
            <Image
              src="/LogoEunoiaWhite.png"
              alt="EUNOIA"
              width={120}
              height={40}
              className="h-10 w-auto"
              priority
            />
          </Link>

          <button
            type="button"
            className="inline-flex items-center rounded-full border border-white/15 px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground transition hover:text-foreground md:hidden"
            onClick={() => setIsMenuOpen((open) => !open)}
            aria-expanded={isMenuOpen}
            aria-label="Toggle navigation menu"
          >
            Menu
          </button>

          <div className="hidden items-center gap-5 text-sm text-muted-foreground md:flex">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="transition hover:text-foreground">
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {isMenuOpen && (
          <div className="mt-4 space-y-1 rounded-2xl border border-white/10 bg-secondary-background/80 p-2 md:hidden">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="block rounded-xl px-3 py-2 text-sm text-muted-foreground transition hover:bg-white/5 hover:text-foreground"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
