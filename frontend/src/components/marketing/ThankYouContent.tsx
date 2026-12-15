"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { getTelHref, getWhatsAppHref } from "@/config/site";

export function ThankYouContent() {
  const searchParams = useSearchParams();
  const ref = searchParams.get("ref");
  const service = searchParams.get("service");
  const isPreview = searchParams.get("preview") === "1";

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:p-10">
      <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </div>

      <h1 className="mt-5 font-heading text-2xl font-extrabold text-[#0F2942] sm:text-3xl">
        Thank You for Your Moving Enquiry!
      </h1>

      <p className="mt-3 text-base text-slate-600">
        {isPreview
          ? "This is a frontend preview of the Thank-You confirmation page. Once the Phase 3 backend is connected, submitted enquiries will generate a live CRM reference ID."
          : "We have received your relocation details. Our move coordinator will review your route and contact you shortly with a transparent quotation."}
      </p>

      {(ref || service) && (
        <div className="mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
          {ref && (
            <p>
              <span className="font-semibold text-[#0F2942]">Enquiry Reference:</span>{" "}
              <span className="font-mono font-bold text-[#E11D48]">{ref}</span>
            </p>
          )}
          {service && (
            <p className="mt-1">
              <span className="font-semibold text-[#0F2942]">Requested Service:</span> {service}
            </p>
          )}
        </div>
      )}

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={getTelHref()}
          data-track="phone_click"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#0F2942] px-5 py-3 text-sm font-semibold text-white hover:bg-[#134E5E] sm:w-auto"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call Coordinator
        </a>
        <a
          href={getWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 sm:w-auto"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp Us
        </a>
        <Link
          href="/"
          className="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 sm:w-auto"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
