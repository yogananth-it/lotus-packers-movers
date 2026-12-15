import Link from "next/link";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export default function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Header />
      <main className="flex flex-1 items-center justify-center px-4 py-20">
        <div className="max-w-lg text-center">
          <p className="font-heading text-sm font-bold uppercase tracking-wider text-[#E11D48]">
            404 &mdash; Page Not Found
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-[#0F2942] sm:text-4xl">
            We Couldn&apos;t Find That Page
          </h1>
          <p className="mt-3 text-base text-slate-600">
            The page you are looking for may have moved. Use the links below to explore our moving
            services or request a free quote.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="rounded-lg bg-[#0F2942] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#134E5E]"
            >
              Go to Homepage
            </Link>
            <Link
              href="/services"
              className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Browse Services
            </Link>
            <Link
              href="/contact#quote-form"
              className="rounded-lg bg-[#E11D48] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BE123C]"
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
