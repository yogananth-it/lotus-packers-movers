import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getTelHref, getWhatsAppHref, siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { LotusLogo } from "@/components/ui/LotusLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#0B2D71] text-white pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Brand / Logo & Instagram */}
          <div className="flex flex-col items-start">
            <LotusLogo inverted compact />
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#E8F1FF]/85">
              {siteConfig.tagline}. Trusted household, office, and vehicle relocation services
              across Chennai, Bangalore, Hyderabad, Coimbatore &amp; pan-India.
            </p>

            <div className="mt-5">
              <p className="font-heading text-xs font-bold uppercase tracking-wider text-[#E8F1FF]">
                Follow Us
              </p>
              <div className="mt-2.5 flex items-center">
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Lotus Packers & Movers on Instagram"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0B2D71] shadow-xs transition-colors hover:bg-[#0052CC] hover:text-white"
                >
                  <svg
                    className="h-4 w-4 fill-none stroke-current"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#E8F1FF]">
              Quick Links
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-[#E8F1FF]/90">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Our Services (All 6 Services) */}
          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#E8F1FF]">
              Our Services
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-[#E8F1FF]/90">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-white hover:underline"
                  >
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Contact (Exact Order with Icons) */}
          <div>
            <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#E8F1FF]">
              Contact
            </h2>
            <ul className="mt-3 space-y-2.5 text-xs text-[#E8F1FF]/90">
              <li>
                <a
                  href={getTelHref()}
                  data-track="phone_click"
                  className="flex items-start gap-2.5 transition-colors hover:text-white hover:underline"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#9CC2FF]" aria-hidden="true" />
                  <span>{siteConfig.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="whatsapp_click"
                  className="flex items-start gap-2.5 transition-colors hover:text-white hover:underline"
                >
                  <MessageCircle
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#9CC2FF]"
                    aria-hidden="true"
                  />
                  <span>WhatsApp</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-start gap-2.5 break-all transition-colors hover:text-white hover:underline"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9CC2FF]" aria-hidden="true" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors hover:text-white hover:underline"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9CC2FF]" aria-hidden="true" />
                  <span>{siteConfig.shortAddress}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-[#E8F1FF]/85">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#9CC2FF]" aria-hidden="true" />
                <span>{siteConfig.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-5 text-center text-xs text-[#E8F1FF]/80 sm:text-left">
          <p>&copy; 2026 {siteConfig.brandName}. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
}
