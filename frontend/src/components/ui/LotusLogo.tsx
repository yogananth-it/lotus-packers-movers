interface LotusLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Lotus Packers & Movers emblem + wordmark in strictly blue & white palette.
 */
export function LotusLogo({ inverted = false, compact = false }: LotusLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="38"
        height="34"
        viewBox="0 0 42 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Center petal */}
        <path
          d="M21 4C17.6 10.5 16.5 17.5 21 26C25.5 17.5 24.4 10.5 21 4Z"
          fill={inverted ? "#FFFFFF" : "#0052CC"}
        />
        {/* Inner left petal */}
        <path
          d="M19.8 25.8C13.8 22 10.6 16.4 11.3 9.8C16 12.2 18.7 17.2 19.8 25.8Z"
          fill={inverted ? "#E8F1FF" : "#0B2D71"}
        />
        {/* Inner right petal */}
        <path
          d="M22.2 25.8C28.2 22 31.4 16.4 30.7 9.8C26 12.2 23.3 17.2 22.2 25.8Z"
          fill={inverted ? "#E8F1FF" : "#0B2D71"}
        />
        {/* Outer left petal */}
        <path
          d="M18.4 26.8C11 26 5.5 21.8 4 15.5C9.5 16.5 14.5 20.5 18.4 26.8Z"
          fill={inverted ? "#BFD7FF" : "#7FB3FF"}
        />
        {/* Outer right petal */}
        <path
          d="M23.6 26.8C31 26 36.5 21.8 38 15.5C32.5 16.5 27.5 20.5 23.6 26.8Z"
          fill={inverted ? "#BFD7FF" : "#7FB3FF"}
        />
        {/* Lotus base curve */}
        <path
          d="M11 29.5C14.2 31.2 17.5 32 21 32C24.5 32 27.8 31.2 31 29.5"
          stroke={inverted ? "#FFFFFF" : "#0052CC"}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-heading font-extrabold tracking-tight uppercase ${
            compact ? "text-lg" : "text-lg sm:text-xl"
          } ${inverted ? "text-white" : "text-[#0B2D71]"}`}
        >
          LOTUS
        </span>
        <span
          className={`mt-0.5 text-[10px] font-bold tracking-[0.14em] uppercase ${
            inverted ? "text-[#E8F1FF]" : "text-[#0052CC]"
          }`}
        >
          PACKERS &amp; MOVERS
        </span>
      </span>
    </span>
  );
}
