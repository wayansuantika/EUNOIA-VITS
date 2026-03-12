import { createWhatsAppLink } from "@/app/lib/products";

export default function WhatsAppButton() {
  return (
    <a
      href={createWhatsAppLink("Hi, I want to order:")}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 rounded-full bg-emerald-500 px-5 py-3 text-sm font-semibold text-emerald-950 shadow-[0_8px_32px_rgba(16,185,129,0.35)] transition hover:scale-[1.02]"
    >
      Order via WhatsApp
    </a>
  );
}
