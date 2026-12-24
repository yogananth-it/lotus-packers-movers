import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { getTelHref, getWhatsAppHref } from "@/config/site";

interface FinalCtaSectionProps {
  title?: string;
  subtitle?: string;
  quoteHref?: string;
}

export function FinalCtaSection({
  title = "Planning a Move Soon? Get Your Free Relocation Quote",
  subtitle = "Speak directly with our moving coordinator or submit your route details for a transparent, no-obligation estimate.",
  quoteHref = "#quote-form",
}: FinalCtaSectionProps) {
  return (
    <section className="bg-[#0B2D71] py-14 text-white sm:py-16">
      <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-heading text-2xl font-bold sm:text-3xl">{title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-[#E8F1FF] sm:text-base">{subtitle}</p>
        <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={quoteHref}
            className="inline-flex w-full items-center justify-center rounded-full bg-[#0052CC] px-6 py-3 text-sm font-semibold text-white shadow-sm ring-1 ring-white/20 transition-colors hover:bg-[#0041A3] sm:w-auto"
          >
            Get Free Quote
          </Link>
          <a
            href={getTelHref()}
            data-track="phone_click"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/20 sm:w-auto"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Now
          </a>
          <a
            href={getWhatsAppHref()}
            target="_blank"
            rel="noopener noreferrer"
            data-track="whatsapp_click"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B2D71] transition-colors hover:bg-[#E8F1FF] sm:w-auto"
          >
            <MessageCircle className="h-4 w-4 text-[#0052CC]" aria-hidden="true" />
            WhatsApp Us
          </a>
        </div>
      </div>
    </section>
  );
}
