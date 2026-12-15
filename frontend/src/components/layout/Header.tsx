"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, X } from "lucide-react";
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
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-600 rounded-md">
          <LotusLogo />
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6">
          {siteConfig.navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-[#0F2942] ${
                  isActive ? "text-[#E11D48] font-semibold" : "text-slate-700"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={getTelHref()}
            data-track="phone_click"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 px-3.5 py-2 text-sm font-semibold text-[#0F2942] transition-colors hover:border-[#0F2942] hover:bg-slate-50"
          >
            <Phone className="h-4 w-4 text-[#134E5E]" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <Link
            href={quoteHref}
            className="inline-flex items-center justify-center rounded-lg bg-[#E11D48] px-4 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#BE123C]"
          >
            Get Free Quote
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 lg:hidden"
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
                      ? "bg-rose-50 text-[#E11D48] font-semibold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-slate-100 pt-4">
            <a
              href={getTelHref()}
              data-track="phone_click"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold text-[#0F2942]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call Now
            </a>
            <Link
              href={quoteHref}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center rounded-lg bg-[#E11D48] px-3 py-2.5 text-sm font-semibold text-white"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
