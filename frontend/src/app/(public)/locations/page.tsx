import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { locations } from "@/data/locations";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";

export const metadata: Metadata = {
  title: "Service Locations | Lotus Packers & Movers",
  description:
    "Explore Lotus Packers & Movers service locations including Bangalore, Chennai, Hyderabad, and Coimbatore for local and intercity relocations.",
};

export default function LocationsIndexPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Locations" }]} />

      <section className="bg-gradient-to-br from-[#0F2942] to-[#134E5E] py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-rose-300">
            Cities We Serve
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
            Packers &amp; Movers Service Locations
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-200">
            Dedicated local moving teams in our primary service hubs plus pan-India intercity
            connections. Select a city to view covered neighborhoods and local shifting details.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            {locations.map((loc) => (
              <article
                key={loc.slug}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0F2942]/5 px-3 py-1 text-xs font-semibold text-[#0F2942]">
                      <MapPin className="h-3.5 w-3.5 text-[#E11D48]" aria-hidden="true" />
                      {loc.state}
                    </span>
                    <span className="text-xs text-slate-500">
                      {loc.areasCovered.length}+ areas covered
                    </span>
                  </div>
                  <h2 className="mt-4 font-heading text-2xl font-bold text-[#0F2942]">
                    Packers &amp; Movers in {loc.city}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{loc.heroSubtitle}</p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {loc.areasCovered.slice(0, 5).map((area) => (
                      <span
                        key={area}
                        className="rounded-md bg-slate-100 px-2.5 py-1 text-xs text-slate-700"
                      >
                        {area}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#134E5E] hover:text-[#E11D48]"
                  >
                    Explore {loc.city} Page
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/locations/${loc.slug}#quote-form`}
                    className="rounded-lg bg-[#E11D48] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#BE123C]"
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
