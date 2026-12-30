import type { Metadata } from "next";
import { allFaqs } from "@/data/faqs";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Frequently Asked Questions | ${siteConfig.brandName}`,
  description:
    "Answers to common questions about moving pricing, house shifting, office relocation, car and bike transport, packing materials, and delivery timelines.",
};

const categories = [
  "Booking & Pricing",
  "City & Home Shifting",
  "Packing & Office Moves",
  "Vehicle & Intercity",
] as const;

export default function FaqPage() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />

      <section className="bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-[#FFFFFF] py-8 text-[#0B2D71] md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0052CC]">
            Relocation Guide
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold sm:text-4xl">
            Frequently Asked Questions
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-600">
            Everything you need to know about booking, packing standards, transit timelines, and
            vehicle relocation.
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
          {categories.map((category) => {
            const items = allFaqs.filter((f) => f.category === category);
            return (
              <div key={category}>
                <h2 className="mb-4 font-heading text-xl font-bold text-[#0B2D71] sm:text-2xl">
                  {category}
                </h2>
                <FaqAccordion items={items} />
              </div>
            );
          })}
        </div>
      </section>

      <FinalCtaSection quoteHref="/contact#quote-form" />
    </>
  );
}
