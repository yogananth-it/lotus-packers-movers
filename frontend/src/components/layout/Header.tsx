"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { getTelHref, siteConfig } from "@/config/site";
import { LotusLogo } from "@/components/ui/LotusLogo";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const quoteHref =
    pathname === "/" ||
    pathname.startsWith("/services/") ||
    pathname.startsWith("/locations/") ||
    pathname === "/contact"
      ? "#quote-form"
      : "/contact#quote-form";

  return (
    <header className="sticky top-0 z-40 border-b border-white/15 bg-[#0B2D71] text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="rounded-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8F1FF]"
        >
          <LotusLogo inverted />
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative py-1.5 text-sm font-medium transition-colors hover:text-white ${
                  isActive
                    ? "font-semibold text-white after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-[#0052CC]"
                    : "text-[#E8F1FF]/90"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <a
            href={getTelHref()}
            data-track="phone_click"
            className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors hover:text-[#E8F1FF]"
          >
            <Phone className="h-4 w-4 text-[#E8F1FF]" aria-hidden="true" />
            <span>{siteConfig.phoneDisplay}</span>
          </a>
          <Link
            href={quoteHref}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0052CC] px-5 py-2 text-sm font-semibold text-white shadow-sm ring-1 ring-white/20 transition-colors hover:bg-[#0041A3]"
          >
            <span>Get a Quote</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 p-2 text-white hover:bg-[#0052CC] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-white/15 bg-[#0B2D71] px-4 pb-5 pt-3 lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {siteConfig.navigation.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3 py-2.5 text-base font-medium ${
                    isActive
                      ? "bg-[#0052CC] font-semibold text-white"
                      : "text-[#E8F1FF] hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/15 pt-4">
            <a
              href={getTelHref()}
              data-track="phone_click"
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4 text-[#E8F1FF]" aria-hidden="true" />
              Call Now
            </a>
            <Link
              href={quoteHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#0052CC] px-3 py-2.5 text-sm font-semibold text-white"
            >
              Get a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
