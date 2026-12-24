"use client";

import { useState } from "react";
import { Quote } from "lucide-react";
import { siteConfig } from "@/config/site";

export function ReviewsCarouselCard() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reviews = siteConfig.sampleReviews;
  const current = reviews[activeIndex] ?? reviews[0];

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#CFE0FC] bg-white p-5 shadow-xs">
      <div>
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#0052CC]">
            Customer Reviews
          </p>
          <span className="rounded-full border border-[#BFD7FF] bg-[#E8F1FF] px-2 py-0.5 text-[10px] font-semibold text-[#0B2D71]">
            Sample Content
          </span>
        </div>
        <h3 className="mt-1 font-heading text-lg font-bold text-[#0B2D71]">
          What Our Customers Say
        </h3>

        <div className="mt-4 rounded-xl bg-[#E8F1FF] p-4">
          <Quote className="h-4 w-4 text-[#0052CC]" aria-hidden="true" />
          <p className="mt-2 text-xs leading-relaxed text-[#0B2D71]/85">
            &ldquo;{current.quote}&rdquo;
          </p>
          <div className="mt-3 flex items-center justify-between border-t border-[#CFE0FC] pt-2.5">
            <div>
              <p className="font-heading text-xs font-bold text-[#0B2D71]">
                {current.customerName}
              </p>
              <p className="text-[11px] text-[#0052CC]">
                {current.service} &bull; {current.route}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        className="mt-4 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Sample review slides"
      >
        {reviews.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIndex}
            aria-label={`Show sample review ${idx + 1}`}
            onClick={() => setActiveIndex(idx)}
            className={`h-2 rounded-full transition-all ${
              idx === activeIndex ? "w-5 bg-[#0052CC]" : "w-2 bg-[#CFE0FC] hover:bg-[#93B8F5]"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
