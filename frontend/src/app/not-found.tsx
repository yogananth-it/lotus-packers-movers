import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0B2D71]">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="max-w-lg text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-wider text-[#0052CC]">
            404 &mdash; Page Not Found
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#0B2D71] sm:text-4xl">
            We Couldn&apos;t Find That Page
          </h1>
          <p className="mt-3 text-base text-slate-600">
            The page you are looking for may have moved. Use the links below to explore our moving
            services or request a free quote.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="rounded-full bg-[#0B2D71] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0052CC]"
            >
              Go to Homepage
            </Link>
            <Link
              href="/services"
              className="rounded-full border border-[#CFE0FC] px-5 py-2.5 text-sm font-semibold text-[#0B2D71] hover:bg-[#E8F1FF]"
            >
              Browse Services
            </Link>
            <Link
              href="/contact#quote-form"
              className="rounded-full bg-[#0052CC] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0041A3]"
            >
              Get Free Quote
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
