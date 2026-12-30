import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, Phone, Truck } from "lucide-react";
import { getTelHref } from "@/config/site";
import { getLocationBySlug, locations } from "@/data/locations";
import { services } from "@/data/services";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";

export function generateStaticParams() {
  return locations.map((loc) => ({ slug: loc.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);
  if (!loc) return {};
  return {
    title: loc.seo.title,
    description: loc.seo.description,
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const loc = getLocationBySlug(slug);

  if (!loc) {
    notFound();
  }

  return (
    <>
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Locations", href: "/locations" },
          { label: loc.city },
        ]}
      />

      {/* 1. Hero section */}
      <section className="bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-[#FFFFFF] py-8 text-[#0B2D71] md:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#CFE0FC] bg-white px-3 py-1 text-xs font-semibold text-[#0052CC]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {loc.city === loc.state ? loc.city : `${loc.city}, ${loc.state}`}
            </div>
            <h1 className="mt-3 font-heading text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              Packers and Movers in {loc.city}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {loc.heroSubtitle}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="#quote-form"
                className="inline-flex items-center gap-2 rounded-full bg-[#0052CC] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0041A3]"
              >
                Get Free Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={getTelHref()}
                data-track="phone_click"
                className="inline-flex items-center gap-2 rounded-full border border-[#CFE0FC] bg-white px-6 py-3 text-sm font-semibold text-[#0B2D71] hover:border-[#0052CC]"
              >
                <Phone className="h-4 w-4 text-[#0052CC]" aria-hidden="true" />
                Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Enquiry form */}
      <div className="relative z-10 mx-auto -mt-6 max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <EnquiryForm
          defaultMovingFrom={loc.city}
          heading={`Get a Free Quote for Moving in ${loc.city}`}
          subheading={`Planning a local shift in ${loc.city} or moving to another city? Tell us your route below.`}
          sourcePage={`/locations/${loc.slug}`}
        />
      </div>

      {/* 3. Packers & Movers in [Location] */}
      <section className="py-8 md:py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
              Reliable Relocation Specialists in {loc.city}
            </h2>
            {loc.overviewParagraphs.map((para) => (
              <p key={para} className="text-base leading-relaxed text-slate-600">
                {para}
              </p>
            ))}
          </div>

          <div className="rounded-2xl border border-[#CFE0FC] bg-[#E8F1FF]/60 p-6 lg:col-span-5">
            <h3 className="flex items-center gap-2 font-heading text-lg font-bold text-[#0B2D71]">
              <Truck className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />
              Popular Intercity Routes from {loc.city}
            </h3>
            <ul className="mt-4 divide-y divide-[#CFE0FC]">
              {loc.popularRoutes.map((route) => (
                <li key={route.to} className="py-3 first:pt-0 last:pb-0">
                  <div className="flex items-center justify-between text-sm font-semibold text-[#0B2D71]">
                    <span>{route.to}</span>
                    <span className="rounded border border-[#CFE0FC] bg-white px-2 py-0.5 text-xs text-[#0052CC]">
                      {route.typicalTransit}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-slate-600">{route.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Services available */}
      <section className="bg-[#E8F1FF] py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            Moving Services Available in {loc.city}
          </h2>
          <p className="mt-2 text-sm text-[#0B2D71]/80">
            Select any service below to explore full packing specs and checklists.
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link
                key={s.slug}
                href={`/services/${s.slug}`}
                className="group rounded-xl border border-[#CFE0FC] bg-white p-4 transition-colors hover:border-[#0052CC]"
              >
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E8F1FF] text-[#0052CC]">
                  <ServiceIcon slug={s.slug} className="h-4 w-4" />
                </div>
                <h3 className="mt-3 font-heading text-sm font-bold text-[#0B2D71] group-hover:text-[#0052CC]">
                  {s.name}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{s.shortTitle}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Areas covered */}
      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            Areas Covered in {loc.city}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Doorstep pickup and delivery across major residential, commercial, and IT zones in{" "}
            {loc.city}.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {loc.areasCovered.map((area) => (
              <div
                key={area}
                className="flex items-center gap-2 rounded-lg border border-[#CFE0FC] bg-white px-4 py-3 text-sm font-medium text-[#0B2D71]"
              >
                <MapPin className="h-4 w-4 shrink-0 text-[#0052CC]" aria-hidden="true" />
                <span>{area}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Why choose Lotus */}
      <section className="bg-[#E8F1FF] py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            Why Choose Lotus Packers &amp; Movers in {loc.city}
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2">
            {loc.localConsiderations.map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-3 rounded-xl border border-[#CFE0FC] bg-white p-5"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#0052CC]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="font-heading text-base font-bold text-[#0B2D71]">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Moving process */}
      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            How Relocation Works in {loc.city}
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {loc.process.map((step) => (
              <div key={step.step} className="rounded-xl border border-[#CFE0FC] bg-white p-5">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B2D71] font-heading text-xs font-bold text-white">
                  {step.step}
                </span>
                <h3 className="mt-3 font-heading text-base font-bold text-[#0B2D71]">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="bg-[#E8F1FF] py-8 md:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            {loc.city} Moving FAQs
          </h2>
          <div className="mt-6">
            <FaqAccordion items={loc.faqs} />
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <FinalCtaSection
        title={`Moving Within or From ${loc.city}?`}
        subtitle={`Lock in your preferred pickup slot in ${loc.city} with a transparent moving quote today.`}
      />
    </>
  );
}
