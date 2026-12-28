import Image from "next/image";

export function IndiaMapGraphic() {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-xl border border-[#CFE0FC] bg-white">
      <Image
        src="/images/locations-india.png"
        alt="Lotus Packers & Movers Service Across India covering Delhi NCR, Jaipur, Ahmedabad, Kolkata, Mumbai, Pune, Hyderabad, Bangalore, Chennai, Coimbatore, and Kochi"
        fill
        sizes="(max-width: 1024px) 100vw, 33vw"
        className="object-contain p-1"
      />
    </div>
  );
}
