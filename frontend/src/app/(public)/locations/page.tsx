import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { locations } from "@/data/locations";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";

export const metadata: Metadata = {
  title: "Service Locations | Lotus Packers & Movers",
  description:
    "Explore Lotus Packers & Movers service locations including Bangalore, Chennai, Hyderabad, Coimbatore, Trichy, and Andhra Pradesh for local and intercity relocations.",
};

export default function LocationsIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Locations" }]} />

      <section className="bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-[#FFFFFF] py-8 text-[#0B2D71] md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0052CC]">
            Cities We Serve
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
            Packers &amp; Movers Service Locations
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Dedicated local moving teams in our primary service hubs plus pan-India intercity
            connections. Select a city to view covered neighborhoods and local shifting details.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {locations.map((loc) => (
              <article
                key={loc.slug}
                className="flex flex-col justify-between rounded-2xl border border-[#CFE0FC] bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8F1FF] px-3 py-1 text-xs font-semibold text-[#0B2D71]">
                      <MapPin className="h-3.5 w-3.5 text-[#0052CC]" aria-hidden="true" />
                      {loc.state}
                    </span>
                    <span className="text-xs text-slate-500">
                      {loc.areasCovered.length}+ areas covered
                    </span>
                  </div>
                  <h2 className="mt-4 font-heading text-2xl font-bold text-[#0B2D71]">
                    Packers &amp; Movers in {loc.city}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{loc.heroSubtitle}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {loc.areasCovered.slice(0, 5).map((area) => (
                      <span
                        key={area}
                        className="rounded-md bg-[#E8F1FF] px-2.5 py-1 text-xs text-[#0B2D71]"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#E8F1FF] pt-4">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B2D71] hover:text-[#0052CC]"
                  >
                    Explore Packers and movers in {loc.city}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/locations/${loc.slug}#quote-form`}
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
