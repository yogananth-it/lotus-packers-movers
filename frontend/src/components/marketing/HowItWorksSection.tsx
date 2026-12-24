const steps = [
  {
    step: "01",
    title: "Request a Free Quote",
    description:
      "Fill in your pickup, drop location, moving date, and service type in under 60 seconds.",
  },
  {
    step: "02",
    title: "Pre-Move Survey & Estimate",
    description:
      "Our coordinator confirms your inventory and shares a clear, written relocation estimate.",
  },
  {
    step: "03",
    title: "Safe Packing & Loading",
    description:
      "Trained crew arrives on schedule with protective materials and loads your goods securely.",
  },
  {
    step: "04",
    title: "Timely Delivery & Setup",
    description:
      "Doorstep unloading, room-wise placement, and inventory check at your new destination.",
  },
];

export function HowItWorksSection() {
  return (
    <section className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0052CC]">
            Simple 4-Step Process
          </p>
          <h2 className="mt-2 font-heading text-2xl font-bold text-[#0B2D71] sm:text-3xl">
            How It Works
          </h2>
          <p className="mt-2 text-base text-slate-600">
            A predictable, stress-free relocation workflow from first call to final box placement.
          </p>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div
              key={item.step}
              className="relative rounded-xl border border-[#CFE0FC] bg-white p-6"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B2D71] font-heading text-sm font-bold text-white">
                {item.step}
              </span>
              <h3 className="mt-4 font-heading text-lg font-bold text-[#0B2D71]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
