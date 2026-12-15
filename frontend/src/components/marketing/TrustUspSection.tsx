import { Clock, FileCheck2, PackageCheck, ShieldCheck } from "lucide-react";

const trustPillars = [
  {
    icon: ShieldCheck,
    title: "Multi-Layer Damage Protection",
    description: "5-ply cartons, bubble wrap, foam sheets, and stretch film for fragile and heavy goods.",
  },
  {
    icon: FileCheck2,
    title: "Upfront Transparent Quotes",
    description: "Clear itemized estimates based on volume and access—no surprise move-day fees.",
  },
  {
    icon: PackageCheck,
    title: "Trained Packing Specialists",
    description: "Organized labeling, careful furniture disassembly, and balanced carrier stacking.",
  },
  {
    icon: Clock,
    title: "Dedicated Coordinator",
    description: "Single point of contact from pre-move survey through pickup, transit, and unloading.",
  },
];

export function TrustUspSection() {
  return (
    <section className="border-y border-slate-200 bg-slate-50 py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {trustPillars.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F2942]/5 text-[#134E5E]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-3 font-heading text-base font-bold text-[#0F2942]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
