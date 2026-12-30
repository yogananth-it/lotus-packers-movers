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
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article
                key={service.slug}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#CFE0FC] bg-white shadow-xs transition-all hover:-translate-y-0.5 hover:border-[#0052CC] hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-t-2xl bg-[#E8F1FF]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="h-full w-full object-cover object-[center_25%] transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2.5">
                    <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F1FF] text-[#0052CC]">
                      <ServiceIcon slug={service.slug} className="h-5 w-5" />
                    </div>
                    <h2 className="font-heading text-xl font-bold text-[#0B2D71]">
                      {service.name}
                    </h2>
                  </div>

                  <div className="mt-4 flex flex-1 items-end justify-between gap-4">
                    <p className="text-sm leading-relaxed text-slate-600">
                      {service.heroDescription}
                    </p>
                    <Link
                      href={`/services/${service.slug}`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0052CC] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#0041A3]"
                    >
                      <span>Get Quote</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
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
