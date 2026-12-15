interface LotusLogoProps {
  inverted?: boolean;
  compact?: boolean;
}

/**
 * Text-based lotus emblem placeholder designed for easy brand replacement.
 */
export function LotusLogo({ inverted = false, compact = false }: LotusLogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          width="36"
          height="36"
          rx="9"
          fill={inverted ? "#1E3A5F" : "#0F2942"}
        />
        <path
          d="M18 7C15.5 11.5 14.5 15.8 18 22.5C21.5 15.8 20.5 11.5 18 7Z"
          fill="#FB7185"
        />
        <path
          d="M18 22.5C13 20.5 9.8 17 8.5 12.5C12.8 13.5 15.8 16.5 18 22.5Z"
          fill="#F43F5E"
        />
        <path
          d="M18 22.5C23 20.5 26.2 17 27.5 12.5C23.2 13.5 20.2 16.5 18 22.5Z"
          fill="#F43F5E"
        />
        <path
          d="M10 24.5C12.6 26.2 15.2 27 18 27C20.8 27 23.4 26.2 26 24.5"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-heading font-bold tracking-tight ${
            compact ? "text-base" : "text-base sm:text-lg"
          } ${inverted ? "text-white" : "text-slate-900"}`}
        >
          Lotus Packers &amp; Movers
        </span>
        <span
          className={`text-[11px] font-medium tracking-wide uppercase ${
            inverted ? "text-slate-300" : "text-slate-500"
          }`}
        >
          Safe &amp; Hassle-Free Moves
        </span>
      </span>
    </span>
  );
}
