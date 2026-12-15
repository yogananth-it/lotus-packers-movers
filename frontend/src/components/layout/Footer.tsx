import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getTelHref, getWhatsAppHref, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { locations } from "@/data/locations";
import { LotusLogo } from "@/components/ui/LotusLogo";

export function Footer() {
  return (
    <footer className="bg-[#0F2942] text-slate-200 pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <LotusLogo inverted />
            <p className="text-sm leading-relaxed text-slate-300">
              Reliable packing, loading, household shifting, office relocation, and vehicle
              transportation designed for safe, stress-free moves.
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              <a
                href={getTelHref()}
                data-track="phone_click"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-semibold text-white hover:bg-white/20"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={getWhatsAppHref()}
                target="_blank"
                rel="noopener noreferrer"
                data-track="whatsapp_click"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Moving Services
            </h2>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Locations &amp; Company
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {locations.map((loc) => (
                <li key={loc.slug}>
                  <Link
                    href={`/locations/${loc.slug}`}
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    Packers &amp; Movers in {loc.city}
                  </Link>
                </li>
              ))}
              <li className="pt-2 border-t border-white/10">
                <Link href="/about" className="text-slate-300 hover:text-white">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-300 hover:text-white">
                  Frequently Asked Questions
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-300 hover:text-white">
                  Contact &amp; Get Quote
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              Contact Information
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-rose-400" aria-hidden="true" />
                <span>
                  <a href={getTelHref()} data-track="phone_click" className="hover:text-white">
                    {siteConfig.phoneDisplay}
                  </a>
                  {siteConfig.isContactPlaceholder && (
                    <span className="block text-[11px] text-slate-400">(Placeholder number)</span>
                  )}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-rose-400" aria-hidden="true" />
                <a href={`mailto:${siteConfig.email}`} className="break-all hover:text-white">
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-rose-400" aria-hidden="true" />
                <span>{siteConfig.address}</span>
              </li>
              <li className="text-xs text-slate-400">{siteConfig.businessHours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>&copy; 2026 {siteConfig.brandName}. All rights reserved.</p>
          <p>Safe Household, Office &amp; Vehicle Relocations</p>
        </div>
      </div>
    </footer>
  );
}
