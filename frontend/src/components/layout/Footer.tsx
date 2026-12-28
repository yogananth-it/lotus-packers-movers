import Link from "next/link";
import { siteConfig } from "@/config/site";
import { LotusLogo } from "@/components/ui/LotusLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#0B2D71] text-white pb-20 md:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="shrink-0">
            <LotusLogo inverted compact />
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:flex lg:items-start lg:gap-10">
            <div>
              <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#E8F1FF]">
                Quick Links
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#E8F1FF]/90">
                {siteConfig.navigation.map((item, idx) => (
                  <span key={item.href} className="inline-flex items-center gap-2.5">
                    <Link href={item.href} className="transition-colors hover:text-white hover:underline">
                      {item.label}
                    </Link>
                    {idx < siteConfig.navigation.length - 1 && (
                      <span className="text-white/30" aria-hidden="true">
                        |
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#E8F1FF]">
                Our Services
              </h2>
              <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#E8F1FF]/90">
                <Link
                  href="/services/household-shifting"
                  className="transition-colors hover:text-white hover:underline"
                >
                  House Shifting
                </Link>
                <span className="text-white/30" aria-hidden="true">
                  |
                </span>
                <Link
                  href="/services/office-relocation"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Office Shifting
                </Link>
                <span className="text-white/30" aria-hidden="true">
                  |
                </span>
                <Link
                  href="/services/packing-unpacking"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Packing &amp; Unpacking
                </Link>
                <span className="text-white/30" aria-hidden="true">
                  |
                </span>
                <Link
                  href="/services/vehicle-transportation"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Vehicle Shifting
                </Link>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#E8F1FF]">
                Contact
              </h2>
              <div className="mt-2 space-y-1 text-xs text-[#E8F1FF]/90">
                <p>
                  <a href={`tel:${siteConfig.phone}`} className="hover:text-white hover:underline">
                    {siteConfig.phoneDisplay}
                  </a>{" "}
                  &bull;{" "}
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    WhatsApp
                  </a>
                </p>
                <p>
                  <a href={`mailto:${siteConfig.email}`} className="hover:text-white hover:underline">
                    {siteConfig.email}
                  </a>
                </p>
                <p className="max-w-xs text-[11px] text-[#E8F1FF]/80">
                  <a
                    href={siteConfig.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white hover:underline"
                  >
                    {siteConfig.address}
                  </a>
                </p>
                <p className="text-[11px] text-[#E8F1FF]/75">{siteConfig.hours}</p>
              </div>
            </div>

            <div>
              <h2 className="font-heading text-xs font-bold uppercase tracking-wider text-[#E8F1FF]">
                Follow Us
              </h2>
              <div className="mt-2 flex items-center gap-2">
                <a
                  href="#top"
                  aria-label="Lotus Packers & Movers Facebook"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0B2D71] transition-colors hover:bg-[#0052CC] hover:text-white"
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V22h3.4z" />
                  </svg>
                </a>
                <a
                  href="#top"
                  aria-label="Lotus Packers & Movers Instagram"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0B2D71] transition-colors hover:bg-[#0052CC] hover:text-white"
                >
                  <svg className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" className="fill-current stroke-none" />
                  </svg>
                </a>
                <a
                  href="#top"
                  aria-label="Lotus Packers & Movers YouTube"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0B2D71] transition-colors hover:bg-[#0052CC] hover:text-white"
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.2V8.8l5.2 3.2L10 15.2z" />
                  </svg>
                </a>
                <a
                  href="#top"
                  aria-label="Lotus Packers & Movers LinkedIn"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0B2D71] transition-colors hover:bg-[#0052CC] hover:text-white"
                >
                  <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M6.9 8.5H3.6V20h3.3V8.5zM5.2 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM20.4 13.4c0-3.2-1.7-4.9-4.2-4.9-1.9 0-2.8 1-3.3 1.8V8.5H9.6V20h3.3v-6.1c0-1.6.3-3.1 2.2-3.1 1.9 0 2 1.8 2 3.2V20h3.3v-6.6z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-white/15 pt-4 text-xs text-[#E8F1FF]/85 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
            <p>&copy; 2026 {siteConfig.brandName}. All Rights Reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
