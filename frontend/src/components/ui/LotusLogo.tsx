import Image from "next/image";

interface LotusLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Brand logo using /images/lotus-logo.jpg inside a crisp white badge on dark headers/footers.
 */
export function LotusLogo({ inverted = false, compact = false }: LotusLogoProps) {
  return (
    <span
      className={`inline-flex items-center overflow-hidden rounded-lg bg-white select-none ${
        inverted ? "px-2 py-1 shadow-xs ring-1 ring-white/20" : "px-1.5 py-0.5"
      }`}
    >
      <Image
        src="/images/lotus-logo.jpg"
        alt="Lotus Packers & Movers"
        width={compact ? 148 : 168}
        height={compact ? 48 : 54}
        priority
        className={`${compact ? "h-9" : "h-10 sm:h-11"} w-auto object-contain`}
      />
    </span>
  );
}
