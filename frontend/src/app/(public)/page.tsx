import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MapPin, MessageCircle, Phone, ShieldCheck, Truck } from "lucide-react";
import { getTelHref, getWhatsAppHref, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { homepageFaqs } from "@/data/faqs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { TrustUspSection } from "@/components/marketing/TrustUspSection";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";
import { WhyLotusSection } from "@/components/marketing/WhyLotusSection";
import { HowItWorksSection } from "@/components/marketing/HowItWorksSection";
import { ReviewsSection } from "@/components/marketing/ReviewsSection";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";

export const metadata: Metadata = {
  title: "Lotus Packers & Movers | Safe Household, Office & Vehicle Relocation",
  description:
    "Reliable packing and moving services for homes, offices, vehicles and intercity relocations. Request a free moving quote from Lotus Packers & Movers.",
};

export default function HomePage() {
  return (
    <>
      {/* 2. Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0F2942] via-[#123552] to-[#134E5E] text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-rose-200">
              <ShieldCheck className="h-4 w-4 text-rose-300" aria-hidden="true" />
              Household &bull; Office &bull; Vehicle &bull; Intercity Moves
            </div>
            <h1 className="mt-4 font-heading text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              Professional Packers &amp; Movers for a Safe &amp; Hassle-Free Move
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Reliable packing and moving services for homes, offices, vehicles and intercity
              relocations.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                href="#quote-form"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E11D48] px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-[#BE123C]"
              >
                Get Free Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={getTelHref()}
                data-track="phone_click"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/20"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_click"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
            </div>

            <ul className="mt-7 grid grid-cols-1 gap-2.5 text-sm text-slate-200 sm:grid-cols-3">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                Multi-layer protective packing
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                Upfront itemized estimates
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
                Door-to-door coordination
              </li>
            </ul>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-white/15 pb-4">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300">
                    <Truck className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-heading text-sm font-bold text-white">
                      {siteConfig.brandName}
                    </p>
                    <p className="text-xs text-slate-300">Local &amp; Domestic Relocation Desk</p>
                  </div>
                </div>
              </div>

              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="flex items-start justify-between gap-4 rounded-lg bg-white/5 p-3">
                  <dt className="text-slate-300">Primary Cities</dt>
                  <dd className="text-right font-semibold text-white">
                    Bangalore, Chennai, Hyderabad, Coimbatore
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-lg bg-white/5 p-3">
                  <dt className="text-slate-300">Core Services</dt>
                  <dd className="text-right font-semibold text-white">
                    Home, Office, Car &amp; Bike Shifting
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4 rounded-lg bg-white/5 p-3">
                  <dt className="text-slate-300">Quick Helpline</dt>
                  <dd className="text-right font-semibold text-rose-300">
                    <a href={getTelHref()} data-track="phone_click" className="hover:underline">
                      {siteConfig.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Quick Enquiry Form */}
      <div className="relative z-10 mx-auto -mt-6 max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <EnquiryForm sourcePage="/" />
      </div>

      {/* 4. Trust and USP Section */}
      <TrustUspSection />

      {/* 5. Our Services */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#E11D48]">
                Complete Relocation Suite
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#0F2942] sm:text-3xl">
                Our Packing &amp; Moving Services
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Dedicated crews, protective materials, and specialized carriers tailored to every
                move type.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#134E5E] hover:text-[#0F2942]"
            >
              View All Services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {services.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#0F2942]/40 hover:shadow-md"
              >
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-rose-50 text-[#E11D48] transition-colors group-hover:bg-[#E11D48] group-hover:text-white">
                    <ServiceIcon slug={service.slug} />
                  </div>
                  <h3 className="mt-3.5 font-heading text-base font-bold text-[#0F2942]">
                    {service.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {service.tagline}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#134E5E] group-hover:text-[#E11D48]">
                  Learn more
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why Choose Lotus Packers & Movers */}
      <WhyLotusSection />

      {/* 7. How It Works */}
      <HowItWorksSection />

      {/* 8. Service Locations */}
      <section className="border-t border-slate-200 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#134E5E]">
                Regional &amp; Intercity Coverage
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#0F2942] sm:text-3xl">
                Service Locations
              </h2>
              <p className="mt-2 text-base text-slate-600">
                Local expertise in key South Indian metros with scheduled domestic connections
                across India.
              </p>
            </div>
            <Link
              href="/locations"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#134E5E] hover:text-[#0F2942]"
            >
              Explore All Locations
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {locations.map((loc) => (
              <Link
                key={loc.slug}
                href={`/locations/${loc.slug}`}
                className="group rounded-xl border border-slate-200 bg-white p-5 transition-all hover:border-[#134E5E] hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0F2942]/5 text-[#0F2942]">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium text-slate-500">{loc.state}</span>
                </div>
                <h3 className="mt-3.5 font-heading text-lg font-bold text-[#0F2942] group-hover:text-[#E11D48]">
                  Packers &amp; Movers in {loc.city}
                </h3>
                <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600">
                  {loc.heroSubtitle}
                </p>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#134E5E]">
                  View {loc.city} coverage
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Customer Reviews (clearly marked sample) */}
      <ReviewsSection />

      {/* 10. Frequently Asked Questions */}
      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#134E5E]">
                Helpful Answers
              </p>
              <h2 className="mt-2 font-heading text-2xl font-bold text-[#0F2942] sm:text-3xl">
                Frequently Asked Questions
              </h2>
            </div>
            <Link
              href="/faq"
              className="inline-flex items-center gap-1 text-sm font-semibold text-[#134E5E] hover:text-[#0F2942]"
            >
              View All FAQs
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="mt-7">
            <FaqAccordion items={homepageFaqs} />
          </div>
        </div>
      </section>

      {/* 11. Final Call to Action */}
      <FinalCtaSection />
    </>
  );
}
