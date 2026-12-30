import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin, Phone, ShieldCheck } from "lucide-react";
import { getTelHref } from "@/config/site";
import { getRelatedServices, getServiceBySlug, services } from "@/data/services";
import { locations } from "@/data/locations";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { FaqAccordion } from "@/components/marketing/FaqAccordion";
import { FinalCtaSection } from "@/components/marketing/FinalCtaSection";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.seo.title,
    description: service.seo.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const related = getRelatedServices(service.relatedSlugs);

  return (
    <>
      {/* 2. Breadcrumb navigation */}
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.name },
        ]}
      />

      {/* 3. Hero section */}
      <section className="bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-[#FFFFFF] py-8 text-[#0B2D71] md:py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#CFE0FC] bg-white px-3 py-1 text-xs font-semibold text-[#0052CC]">
              <ServiceIcon slug={service.slug} className="h-3.5 w-3.5" />
              {service.shortTitle}
            </div>
            <h1 className="mt-3 font-heading text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              {service.name} Services
            </h1>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              {service.heroDescription}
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

          <div className="lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_16px_40px_rgba(11,45,113,0.14)]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Enquiry form (pre-selected service) */}
      <div className="relative z-10 mx-auto -mt-6 max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
        <EnquiryForm
          defaultService={service.name}
          heading={`Request a Free ${service.name} Quote`}
          subheading={`Share your pickup and destination details for an accurate ${service.name.toLowerCase()} estimate.`}
          sourcePage={`/services/${service.slug}`}
        />
      </div>

      {/* 5. Service introduction */}
      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            About Our {service.name} Service
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{service.introduction}</p>
        </div>
      </section>

      {/* 6. Service features */}
      <section className="bg-[#E8F1FF] py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            Key Service Features
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.features.map((feat) => (
              <div
                key={feat.title}
                className="rounded-xl border border-[#CFE0FC] bg-white p-5 shadow-xs"
              >
                <ShieldCheck className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />
                <h3 className="mt-3 font-heading text-base font-bold text-[#0B2D71]">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{feat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Moving process */}
      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            Our {service.name} Process
          </h2>
          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {service.process.map((step) => (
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

      {/* 8. Why Lotus & 9. Service benefits */}
      <section className="bg-[#E8F1FF] py-8 md:py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="rounded-2xl border border-[#CFE0FC] bg-white p-6 sm:p-7">
            <h2 className="font-heading text-xl font-bold text-[#0B2D71] sm:text-2xl">
              Why Choose Lotus for {service.name}
            </h2>
            <ul className="mt-4 space-y-3">
              {service.whyLotus.map((point) => (
                <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#CFE0FC] bg-white p-6 sm:p-7">
            <h2 className="font-heading text-xl font-bold text-[#0B2D71] sm:text-2xl">
              Key Service Benefits
            </h2>
            <ul className="mt-4 space-y-3">
              {service.benefits.map((benefit) => (
                <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#0052CC]"
                    aria-hidden="true"
                  />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 10. FAQs */}
      <section className="py-8 md:py-10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            {service.name} FAQs
          </h2>
          <div className="mt-6">
            <FaqAccordion items={service.faqs} />
          </div>
        </div>
      </section>

      {/* Internal links to related services and locations */}
      <section className="border-t border-[#CFE0FC] bg-[#E8F1FF] py-8 md:py-10">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <h2 className="font-heading text-lg font-bold text-[#0B2D71]">Related Services</h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/services/${rel.slug}`}
                  className="rounded-lg border border-[#CFE0FC] bg-white px-3.5 py-2 text-sm font-medium text-[#0B2D71] hover:border-[#0052CC] hover:text-[#0052CC]"
                >
                  {rel.name}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="font-heading text-lg font-bold text-[#0B2D71]">
              Available Across Key Cities
            </h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {locations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#CFE0FC] bg-white px-3.5 py-2 text-sm font-medium text-[#0B2D71] hover:border-[#0052CC] hover:text-[#0052CC]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#0052CC]" aria-hidden="true" />
                  {loc.city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Final CTA */}
      <FinalCtaSection
        title={`Ready to Book ${service.name}?`}
        subtitle="Get a tailored moving quote or call our relocation coordinator right now."
      />
    </>
  );
}
