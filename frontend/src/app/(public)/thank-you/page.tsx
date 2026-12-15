import { Suspense } from "react";
import type { Metadata } from "next";
import { ThankYouContent } from "@/components/marketing/ThankYouContent";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: `Thank You | ${siteConfig.brandName}`,
  description: "Your relocation enquiry has been received by Lotus Packers & Movers.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="px-4 sm:px-6 lg:px-8">
        <Suspense
          fallback={
            <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
              Loading enquiry confirmation...
            </div>
          }
        >
          <ThankYouContent />
        </Suspense>
      </div>
    </section>
  );
}
