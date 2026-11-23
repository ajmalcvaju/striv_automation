"use client";

import { buildWhatsAppUrl } from "@/config/site";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";

interface FloatingWhatsAppProps {
  message?: string;
}

export function FloatingWhatsApp({ message }: FloatingWhatsAppProps) {
  const href = buildWhatsAppUrl(message);

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with STRIV Automation on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-[0_12px_32px_rgba(37,211,102,0.35)] ring-1 ring-white/20 transition-all hover:bg-[#1EBE5D] hover:shadow-[0_14px_36px_rgba(37,211,102,0.45)] active:scale-95"
    >
      <WhatsAppIcon className="h-6 w-6 fill-white text-white transition-transform duration-200 group-hover:scale-105 sm:h-7 sm:w-7" />
      <span className="hidden sm:inline">WhatsApp B2B Desk</span>
    </a>
  );
}
