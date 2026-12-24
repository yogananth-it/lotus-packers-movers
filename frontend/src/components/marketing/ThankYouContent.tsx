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
    <div className="mx-auto max-w-2xl rounded-2xl border border-[#CFE0FC] bg-white p-7 text-center shadow-sm sm:p-10">
      <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#E8F1FF] text-[#0052CC]">
        <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
      </div>

      <h1 className="mt-5 font-heading text-2xl font-extrabold text-[#0B2D71] sm:text-3xl">
        Thank You for Your Moving Enquiry!
      </h1>

      <p className="mt-3 text-base text-slate-600">
        {isPreview
          ? "This is a frontend preview of the Thank-You confirmation page. Submitted enquiries will show your live confirmation details here."
          : "We have received your relocation details. Our move coordinator will review your route and contact you shortly with a transparent quotation."}
      </p>

      {(ref || service) && (
        <div className="mt-6 rounded-xl border border-[#CFE0FC] bg-[#E8F1FF] p-4 text-sm text-[#0B2D71]">
          {ref && (
            <p>
              <span className="font-semibold">Enquiry Reference:</span>{" "}
              <span className="font-mono font-bold text-[#0052CC]">{ref}</span>
            </p>
          )}
          {service && (
            <p className="mt-1">
              <span className="font-semibold">Requested Service:</span> {service}
            </p>
          )}
        </div>
      )}

      <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a
          href={getTelHref()}
          data-track="phone_click"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0052CC] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0041A3] sm:w-auto"
        >
          <Phone className="h-4 w-4" aria-hidden="true" />
          Call Coordinator
        </a>
        <a
          href={getWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          data-track="whatsapp_click"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B2D71] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0052CC] sm:w-auto"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          WhatsApp Us
        </a>
        <Link
          href="/"
          className="inline-flex w-full items-center justify-center rounded-full border border-[#CFE0FC] px-5 py-3 text-sm font-semibold text-[#0B2D71] hover:bg-[#E8F1FF] sm:w-auto"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
