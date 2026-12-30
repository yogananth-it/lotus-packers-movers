import type { Metadata } from "next";
import Link from "next/link";
import { Award, CheckCircle2, Compass, ShieldCheck, Users } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `About Us | ${siteConfig.brandName}`,
  description:
    "Learn about Lotus Packers & Movers—our relocation standards, multi-layer packing practices, trained crews, and commitment to transparent, stress-free moves.",
};

const values = [
  {
    icon: ShieldCheck,
    title: "Safety-First Packing",
    description:
      "Every carton, appliance, and piece of furniture is wrapped according to transit distance and fragility—never cut-rate single-sheet wrapping.",
  },
  {
    icon: Compass,
    title: "Clear Communication",
    description:
      "From your initial quote enquiry through pickup scheduling and final unloading, a coordinator keeps you informed.",
  },
  {
    icon: Users,
    title: "Respectful Moving Crews",
    description:
      "Uniformed, trained handlers who respect your home, apartment society guidelines, and office IT assets.",
  },
  {
    icon: Award,
    title: "Honest Estimates",
    description:
      "Written, itemized scope upfront so families and businesses can plan relocation budgets confidently.",
  },
];

export default function AboutPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About Us" }]} />

      <section className="bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-[#FFFFFF] py-8 text-[#0B2D71] md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0052CC]">
            About {siteConfig.brandName}
          </p>
          <h1 className="mt-2 max-w-3xl font-heading text-3xl font-extrabold sm:text-4xl">
            Reliable Packing &amp; Moving Built Around Care and Accountability
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
            Lotus Packers &amp; Movers helps families, working professionals, and businesses
            relocate smoothly across neighborhoods and across India—combining sturdy multi-layer
            packing with responsive coordination.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-[#0B2D71]">
              Why Relocations Feel Stressful—And How We Fix It
            </h2>
            <p className="text-base leading-relaxed text-slate-600">
              Most moving headaches come from unclear pricing, rushed packing, and poor follow-up
              once a truck leaves the gate. We structured our operations around single-coordinator
              ownership: every website or phone enquiry enters one centralized workflow so nothing
              falls through the cracks between survey, dispatch, and delivery.
            </p>
            <p className="text-base leading-relaxed text-slate-600">
              Whether you are shifting a 1BHK locally in Bangalore, relocating a corporate workspace
              in Hyderabad, or transporting a car from Chennai or Coimbatore, our crew follows
              documented packing and handling checklists from start to finish.
            </p>
            <ul className="space-y-2.5 pt-2 text-sm text-slate-700">
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                Household, office, local, intercity, and vehicle relocation under one roof
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                Dedicated focus across Bangalore, Chennai, Hyderabad, Coimbatore &amp; pan-India lanes
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                Upfront itemized quotations with clear move-day schedules
              </li>
            </ul>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-xl border border-[#CFE0FC] bg-[#E8F1FF]/60 p-5"
                >
                  <Icon className="h-6 w-6 text-[#0052CC]" aria-hidden="true" />
                  <h3 className="mt-3 font-heading text-base font-bold text-[#0B2D71]">
                    {v.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[#CFE0FC] bg-[#E8F1FF] py-8 md:py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <h2 className="font-heading text-xl font-bold text-[#0B2D71]">
              Explore Our Services &amp; City Coverage
            </h2>
            <p className="mt-1 text-sm text-[#0B2D71]/80">
              See detailed checklists for every moving service or check local areas we cover.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/services"
              className="rounded-full bg-[#0052CC] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0041A3]"
            >
              All Services
            </Link>
            <Link
              href="/locations"
              className="rounded-full border border-[#0B2D71] bg-white px-5 py-2 text-sm font-semibold text-[#0B2D71] hover:bg-[#0B2D71] hover:text-white"
            >
              Service Locations
            </Link>
          </div>
        </div>
      </section>

      <FinalCtaSection quoteHref="/contact#quote-form" />
    </>
  );
}
