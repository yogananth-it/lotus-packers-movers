import { Info, Quote } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ReviewsSection() {
  return (
    <section className="bg-[#E8F1FF] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#0052CC]">
              Customer Feedback
            </p>
            <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
              Customer Reviews
            </h2>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-[#CFE0FC] bg-white px-3 py-1 text-xs font-medium text-[#0B2D71]">
            <Info className="h-3.5 w-3.5 text-[#0052CC]" aria-hidden="true" />
            Sample Content (Placeholder until verified reviews are supplied)
          </span>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {siteConfig.sampleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-[#CFE0FC] bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Quote className="h-5 w-5 text-[#0052CC]" aria-hidden="true" />
                  <span className="rounded bg-[#E8F1FF] px-2 py-0.5 text-[11px] font-medium text-[#0B2D71]">
                    Sample Review
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-700">&ldquo;{review.quote}&rdquo;</p>
              </div>
              <div className="mt-5 border-t border-[#E8F1FF] pt-4">
                <p className="font-heading text-sm font-bold text-[#0B2D71]">
                  {review.customerName}
                </p>
                <p className="text-xs text-[#0052CC]">
                  {review.service} &bull; {review.route}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
