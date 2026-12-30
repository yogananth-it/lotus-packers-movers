import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/data/services";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";

export const metadata: Metadata = {
  title: "Packing & Moving Services | Lotus Packers & Movers",
  description:
    "Explore our 6 core relocation services: House Shifting, Office Shifting, Local Shifting, Intercity Shifting, Vehicle Shifting, and Packing & Unpacking.",
};

export default function ServicesIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Services" }]} />

      <section className="bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-[#FFFFFF] py-8 text-[#0B2D71] md:py-10">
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

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:gap-6">
            {services.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#CFE0FC] bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0052CC] hover:shadow-md sm:rounded-2xl"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#E8F1FF]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 639px) 50vw, 33vw"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-2.5 sm:p-4 lg:p-6">
                  <div className="flex items-center gap-2 sm:gap-2.5">
                    <div className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#E8F1FF] text-[#0052CC] sm:h-10 sm:w-10 sm:rounded-xl">
                      <ServiceIcon slug={service.slug} className="h-3.5 w-3.5 sm:h-5 sm:w-5" />
                    </div>
                    <h2 className="min-w-0 font-heading text-xs font-bold leading-tight text-[#0B2D71] sm:text-base lg:text-xl">
                      {service.name}
                    </h2>
                  </div>

                  <div className="mt-2 flex flex-1 flex-col justify-between gap-2.5 sm:mt-4 sm:flex-row sm:items-end sm:gap-4">
                    <p className="text-[11px] leading-relaxed text-slate-600 sm:text-sm">
                      {service.heroDescription}
                    </p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex w-full shrink-0 items-center justify-center gap-1 rounded-full bg-[#0052CC] px-3 py-1.5 text-[11px] font-semibold text-white shadow-xs transition-colors hover:bg-[#0041A3] sm:w-auto sm:px-4 sm:py-2 sm:text-xs"
                    >
                      <span>Get Quote</span>
                      <ArrowRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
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
