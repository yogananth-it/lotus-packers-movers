import { CheckCircle2 } from "lucide-react";

const reasons = [
  {
    title: "Quality Packing Materials Included",
    description:
      "Every full move includes heavy-duty cartons, corrugated rolls, edge guards, and moisture-barrier stretch wrap.",
  },
  {
    title: "Weatherproof Closed Carriers",
    description:
      "Clean, sealed truck bodies protect furniture, mattresses, and electronics from rain and highway dust.",
  },
  {
    title: "Society & Tech-Park Ready",
    description:
      "Advance vehicle and crew details provided smoothly for gated apartment NOCs and commercial loading bays.",
  },
  {
    title: "End-to-End Accountability",
    description:
      "From quick enquiry follow-up to final unloading sign-off, one responsive team manages your relocation.",
  },
];

export function WhyLotusSection() {
  return (
    <section className="bg-[#E8F1FF] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0052CC]">
            Why Choose Us
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            Why Choose Lotus Packers &amp; Movers
          </h2>
          <p className="mt-2 text-base text-[#0B2D71]/80">
            Built around careful handling, punctual execution, and honest communication at every mile.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {reasons.map((reason) => (
            <div
              key={reason.title}
              className="flex items-start gap-3.5 rounded-xl border border-[#CFE0FC] bg-white p-5"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0052CC]" aria-hidden="true" />
              <div>
                <h3 className="font-heading text-base font-bold text-[#0B2D71]">{reason.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{reason.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
