import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";

export const metadata: Metadata = {
  title: "Packing & Moving Services | Lotus Packers & Movers",
  description:
    "Explore all 10 relocation services: household shifting, office relocation, local moves, domestic & intercity shifting, car & bike transport, packing and loading.",
};

export default function ServicesIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />

      <section className="bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-[#FFFFFF] py-14 text-[#0B2D71]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0052CC]">
            End-to-End Relocation
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
            Our Packing &amp; Moving Services
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Choose a specialized relocation service below to view what is included, our step-by-step
            moving process, and request an instant quote.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#CFE0FC] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8F1FF] text-[#0052CC]">
                    <ServiceIcon slug={service.slug} className="h-5 w-5" />
                  </div>
                  <h2 className="mt-4 font-heading text-xl font-bold text-[#0B2D71]">
                    {service.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.heroDescription}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E8F1FF] pt-4">
                  <Link
                    href={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2D71] hover:text-[#0052CC]"
                  >
                    Service Details
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/services/${service.slug}#quote-form`}
                    className="rounded-full bg-[#0052CC] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#0041A3]"
                  >
                    Get Quote
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaSection quoteHref="/contact#quote-form" />
    </>
  );
}
