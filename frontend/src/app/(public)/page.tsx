import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronDown,
  Clock,
  Handshake,
  Headset,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import { getTelHref, getWhatsAppHref, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { homepageFaqs } from "@/data/faqs";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ServiceIcon } from "@/components/marketing/ServiceIcon";
import { ReviewsCarouselCard } from "@/components/marketing/ReviewsCarouselCard";
import { IndiaMapGraphic } from "@/components/marketing/IndiaMapGraphic";

export const metadata: Metadata = {
  title: "Lotus Packers & Movers | Safe Household, Office & Vehicle Relocation",
  description:
    "Reliable packing and moving services for homes, offices, vehicles and intercity relocations. Request a free moving quote from Lotus Packers & Movers.",
};

const featuredServiceCards = [
  {
    slug: "household-shifting",
    title: "Household Shifting",
    image: "/images/about-family.jpg",
    alt: "Family living room ready for safe household shifting",
  },
  {
    slug: "office-relocation",
    title: "Office Relocation",
    image: "/images/service-office.jpg",
    alt: "Modern corporate office workspace packed for relocation",
  },
  {
    slug: "packing-unpacking",
    title: "Packing & Unpacking",
    image: "/images/service-packing.jpg",
    alt: "Stacked corrugated moving cartons, bubble wrap, and tape",
  },
  {
    slug: "vehicle-transportation",
    title: "Vehicle Transportation",
    image: "/images/service-transport.jpg",
    alt: "Royal-blue container truck on Indian highway for vehicle and cargo transport",
  },
  {
    slug: "loading-unloading",
    title: "Loading & Unloading",
    image: "/images/service-storage.jpg",
    alt: "Organized logistics storage and loading warehouse aisle",
  },
] as const;

const additionalServiceSlugs = [
  "local-shifting",
  "domestic-relocation",
  "intercity-relocation",
  "bike-transportation",
  "car-transportation",
] as const;

const trustCards = [
  {
    icon: ShieldCheck,
    title: "100% Safe & Secure",
  },
  {
    icon: Handshake,
    title: "Transparent Quotes",
  },
  {
    icon: Clock,
    title: "On-Time Delivery",
  },
  {
    icon: Headset,
    title: "Dedicated Support",
  },
] as const;

export default function HomePage() {
  const additionalServices = additionalServiceSlugs
    .map((slug) => services.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <>
      {/* 1. Soft Ice-Blue Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#E8F1FF] via-[#F4F8FF] to-[#FFFFFF] pt-8 pb-16 sm:pt-12 sm:pb-20">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#0052CC] sm:text-sm">
              Safe &bull; Secure &bull; On Time
            </p>
            <h1 className="mt-3 font-heading text-3xl font-extrabold tracking-tight text-[#0B2D71] sm:text-4xl lg:text-[46px] lg:leading-[1.12]">
              Professional Packers &amp; Movers for a Safe &amp; Hassle-Free Move
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Reliable packing and moving services for homes, offices, vehicles and intercity
              relocations. We move your world with care.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="#quote-form"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0052CC] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0041A3]"
              >
                <span>Get a Quote</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={getTelHref()}
                data-track="phone_click"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#CFE0FC] bg-white px-5 py-3 text-sm font-semibold text-[#0B2D71] shadow-xs transition-colors hover:border-[#0052CC] hover:text-[#0052CC]"
              >
                <Phone className="h-4 w-4 text-[#0052CC]" aria-hidden="true" />
                <span>Call Now</span>
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_click"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0B2D71] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#0052CC]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border-4 border-white bg-white shadow-[0_20px_50px_rgba(11,45,113,0.16)]">
              <div className="relative aspect-[16/10] w-full">
                <Image
                  src="/images/service-transport.jpg"
                  alt="Lotus Packers & Movers royal-blue closed container truck on highway"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3 bg-[#0B2D71] px-5 py-3 text-xs text-white">
                <span className="font-semibold">
                  Bangalore &bull; Chennai &bull; Hyderabad &bull; Coimbatore &amp; Pan-India
                </span>
                <span className="rounded-full bg-[#0052CC] px-3 py-0.5 font-semibold text-white">
                  Insured Transit Options
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Floating Quick-Quote Enquiry Form (preserves /api/enquiries) */}
      <div className="relative z-20 mx-auto -mt-10 max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <EnquiryForm
          variant="bar"
          sourcePage="/"
          heading="Get a Free Moving Quote"
        />
      </div>

      {/* 3. OUR SERVICES — Comprehensive Moving Solutions */}
      <section className="bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.16em] text-[#0052CC]">
              <span className="h-px w-8 bg-[#CFE0FC]" aria-hidden="true" />
              <span>Our Services</span>
              <span className="h-px w-8 bg-[#CFE0FC]" aria-hidden="true" />
            </div>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0B2D71] sm:text-3xl">
              Comprehensive Moving Solutions
            </h2>
          </div>

          {/* Top 5 Photo Service Cards */}
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {featuredServiceCards.map((card) => (
              <Link
                key={card.slug}
                href={`/services/${card.slug}`}
                className="group overflow-hidden rounded-2xl border border-[#CFE0FC] bg-white shadow-xs transition-all hover:-translate-y-1 hover:border-[#0052CC] hover:shadow-md"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#E8F1FF]">
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-center gap-2 px-3 py-3.5 text-center">
                  <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#E8F1FF] text-[#0052CC] transition-colors group-hover:bg-[#0052CC] group-hover:text-white">
                    <ServiceIcon slug={card.slug} className="h-4 w-4" />
                  </span>
                  <h3 className="font-heading text-sm font-bold text-[#0B2D71] group-hover:text-[#0052CC]">
                    {card.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>

          {/* Remaining 5 specialized service links + All Services */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
            {additionalServices.map((service) => (
              <Link
                key={service.slug}
                href={`/services/${service.slug}`}
                className="group flex items-center gap-2.5 rounded-xl border border-[#CFE0FC] bg-[#E8F1FF]/55 px-3.5 py-2.5 text-xs font-semibold text-[#0B2D71] transition-colors hover:border-[#0052CC] hover:bg-white hover:text-[#0052CC]"
              >
                <ServiceIcon slug={service.slug} className="h-4 w-4 shrink-0 text-[#0052CC]" />
                <span className="truncate">{service.name}</span>
              </Link>
            ))}
            <Link
              href="/services"
              className="flex items-center justify-center gap-1.5 rounded-xl border border-[#0052CC]/30 bg-[#E8F1FF] px-3.5 py-2.5 text-xs font-bold text-[#0052CC] transition-colors hover:bg-[#0052CC] hover:text-white"
            >
              <span>All 10 Services</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. ABOUT US Split Band with 2x2 Trust Matrix */}
      <section className="bg-[#E8F1FF] py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-4">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-white shadow-md">
              <Image
                src="/images/about-family.jpg"
                alt="Happy Indian family with moving cartons in bright home"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#0052CC]">
              <span className="h-px w-6 bg-[#0052CC]" aria-hidden="true" />
              <span>About Us</span>
            </div>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-[#0B2D71] sm:text-[28px] sm:leading-tight">
              Moving Made Better with Lotus Packers &amp; Movers
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#0B2D71]/80">
              We are a professional packing and moving team committed to delivering safe,
              transparent, and timely relocation services for households, offices, and vehicles
              across India.
            </p>
            <Link
              href="/about"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0052CC] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#0041A3]"
            >
              <span>Know More</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-3.5 lg:col-span-4">
            {trustCards.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="flex flex-col items-center justify-center rounded-2xl border border-[#CFE0FC] bg-white p-5 text-center shadow-xs"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8F1FF] text-[#0052CC]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <p className="mt-3 font-heading text-xs font-bold text-[#0B2D71] sm:text-sm">
                    {item.title}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Bottom 4-Card Bento Row: Locations | Reviews | FAQ | Contact Us */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2 xl:grid-cols-4 lg:px-8">
          {/* Card 1: Our Locations */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#CFE0FC] bg-white p-5 shadow-xs">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0052CC]">
                Our Locations
              </p>
              <h3 className="mt-1 font-heading text-lg font-bold text-[#0B2D71]">
                Service Across India
              </h3>
              <p className="mt-1 text-xs text-slate-600">
                From one city to another, dedicated crews are ready near you.
              </p>

              <div className="mt-4 flex items-center justify-between gap-2">
                <div className="flex flex-col gap-1.5">
                  {locations.map((loc) => (
                    <Link
                      key={loc.slug}
                      href={`/locations/${loc.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2D71] hover:text-[#0052CC]"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#0052CC]" aria-hidden="true" />
                      <span>{loc.city}</span>
                    </Link>
                  ))}
                </div>
                <IndiaMapGraphic />
              </div>
            </div>

            <div className="mt-4">
              <Link
                href="/locations"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0052CC] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0041A3]"
              >
                <span>View Locations</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Card 2: Customer Reviews (Sample Content clearly labeled) */}
          <ReviewsCarouselCard />

          {/* Card 3: Frequently Asked Questions */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#CFE0FC] bg-white p-5 shadow-xs">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0052CC]">
                FAQ
              </p>
              <h3 className="mt-1 font-heading text-lg font-bold text-[#0B2D71]">
                Frequently Asked Questions
              </h3>

              <div className="mt-4 divide-y divide-[#CFE0FC] rounded-xl border border-[#CFE0FC] bg-[#E8F1FF]/55">
                {homepageFaqs.slice(0, 3).map((faq) => (
                  <details key={faq.question} className="group px-3.5 py-2.5">
                    <summary className="flex cursor-pointer list-none items-center justify-between gap-2 text-xs font-semibold text-[#0B2D71] [&::-webkit-details-marker]:hidden">
                      <span>{faq.question}</span>
                      <ChevronDown
                        className="h-4 w-4 shrink-0 text-[#0052CC] transition-transform group-open:rotate-180"
                        aria-hidden="true"
                      />
                    </summary>
                    <p className="mt-2 text-[11px] leading-relaxed text-[#0B2D71]/80">
                      {faq.answer}
                    </p>
                  </details>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <Link
                href="/faq"
                className="inline-flex items-center gap-1 text-xs font-bold text-[#0052CC] hover:underline"
              >
                <span>View All FAQs</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Card 4: Contact Us + Support Portrait */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#CFE0FC] bg-[#E8F1FF] p-5 shadow-xs">
            <div className="relative z-10 pr-20">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0052CC]">
                Contact Us
              </p>
              <h3 className="mt-1 font-heading text-lg font-bold text-[#0B2D71]">
                Get in Touch
              </h3>
              <p className="mt-1 text-xs text-[#0B2D71]/80">We are here to help you!</p>

              <ul className="mt-3.5 space-y-2 text-xs text-[#0B2D71]">
                <li className="flex items-center gap-2 font-semibold">
                  <Phone className="h-3.5 w-3.5 shrink-0 text-[#0052CC]" aria-hidden="true" />
                  <a href={getTelHref()} data-track="phone_click" className="hover:underline">
                    {siteConfig.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 shrink-0 text-[#0052CC]" aria-hidden="true" />
                  <a href={`mailto:${siteConfig.email}`} className="truncate hover:underline">
                    {siteConfig.email}
                  </a>
                </li>
                <li className="flex items-start gap-2 text-[11px] text-[#0B2D71]/80">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0052CC]" aria-hidden="true" />
                  <span className="line-clamp-2">{siteConfig.address}</span>
                </li>
              </ul>
            </div>

            <div className="relative z-10 mt-4">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0052CC] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0041A3]"
              >
                <span>Send a Message</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="pointer-events-none absolute right-0 bottom-0 h-40 w-28 overflow-hidden">
              <Image
                src="/images/support-agent.jpg"
                alt="Lotus Packers & Movers customer support coordinator"
                fill
                sizes="120px"
                className="object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
