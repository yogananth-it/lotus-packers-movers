import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getTelHref, getWhatsAppHref, siteConfig } from "@/config/site";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

export const metadata: Metadata = {
  title: `Contact Us & Request Free Quote | ${siteConfig.brandName}`,
  description:
    "Contact Lotus Packers & Movers by phone, WhatsApp, email, or online enquiry form for household, office, and vehicle relocation quotes.",
};

export default function ContactPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact Us" }]} />

      <section className="bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-[#FFFFFF] py-8 text-[#0B2D71] md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0052CC]">
            Speak With Our Team
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
            Contact {siteConfig.brandName}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Request an estimate online, call our relocation desk, or message us on WhatsApp for a
            quick moving consultation.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-4">
            <div className="rounded-2xl border border-[#CFE0FC] bg-[#E8F1FF]/60 p-6">
              <h2 className="font-heading text-xl font-bold text-[#0B2D71]">Direct Contact</h2>
              <ul className="mt-5 space-y-4 text-sm text-slate-700">
                <li className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#0052CC]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0B2D71]">Phone</p>
                    <a
                      href={getTelHref()}
                      data-track="phone_click"
                      className="text-[#0052CC] hover:underline"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                    {siteConfig.isContactPlaceholder && (
                      <p className="text-xs text-slate-500">Placeholder phone number</p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MessageCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#0052CC]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#0B2D71]">WhatsApp</p>
                    <a
                      href={getWhatsAppHref()}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-track="whatsapp_click"
                      className="text-[#0052CC] hover:underline"
                    >
                      Chat on WhatsApp
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#0052CC]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0B2D71]">Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="break-all text-[#0052CC] hover:underline"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#0052CC]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0B2D71]">Office Address</p>
                    <a
                      href={siteConfig.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#0052CC] hover:underline"
                    >
                      {siteConfig.address}
                    </a>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#0052CC]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0B2D71]">Support Hours</p>
                    <p className="text-slate-600">{siteConfig.hours}</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#CFE0FC] bg-[#E8F1FF] p-6 text-center">
              <MapPin className="mx-auto h-7 w-7 text-[#0052CC]" aria-hidden="true" />
              <p className="mt-2 font-heading text-sm font-bold text-[#0B2D71]">
                Find Us on Google Maps
              </p>
              <p className="mt-1 text-xs text-[#0B2D71]/80">
                East Tambaram, Irumbuliyur, Chennai
              </p>
              <a
                href={siteConfig.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center justify-center rounded-full bg-[#0052CC] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0041A3]"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <EnquiryForm
              compact
              sourcePage="/contact"
              heading="Send Us Your Relocation Enquiry"
              subheading="Complete all required details and our moving coordinator will reach out promptly."
            />
          </div>
        </div>
      </section>
    </>
  );
}
