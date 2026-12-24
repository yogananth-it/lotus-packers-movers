"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, MessageCircle, Phone } from "lucide-react";
import { getTelHref, getWhatsAppHref } from "@/config/site";

export function StickyMobileBar() {
  const pathname = usePathname();
  const hasInlineForm =
    pathname === "/" ||
    pathname.startsWith("/services/") ||
    pathname.startsWith("/locations/") ||
    pathname === "/contact";

  const quoteHref = hasInlineForm ? "#quote-form" : "/contact#quote-form";

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#CFE0FC] bg-white/95 backdrop-blur shadow-[0_-4px_16px_rgba(11,45,113,0.12)] md:hidden"
      role="region"
      aria-label="Quick contact actions"
    >
      <div className="grid grid-cols-3 divide-x divide-[#CFE0FC]">
        <a
          href={getTelHref()}
          data-track="phone_click"
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-xs font-semibold text-[#0B2D71] active:bg-[#E8F1FF]"
        >
          <Phone className="h-4 w-4 text-[#0052CC]" aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <a
          href={getWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          className="flex flex-col items-center justify-center gap-0.5 py-2.5 text-xs font-semibold text-[#0B2D71] active:bg-[#E8F1FF]"
        >
          <MessageCircle className="h-4 w-4 text-[#0052CC]" aria-hidden="true" />
          <span>WhatsApp</span>
        </a>
        <Link
          href={quoteHref}
          className="flex flex-col items-center justify-center gap-0.5 bg-[#0052CC] py-2.5 text-xs font-semibold text-white active:bg-[#0041A3]"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          <span>Get a Quote</span>
        </Link>
      </div>
    </div>
  );
}
