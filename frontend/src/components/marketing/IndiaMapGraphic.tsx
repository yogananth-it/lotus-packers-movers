export const MAJOR_INDIA_CITIES = [
  { name: "Delhi NCR", slug: null },
  { name: "Jaipur", slug: null },
  { name: "Ahmedabad", slug: null },
  { name: "Kolkata", slug: null },
  { name: "Mumbai", slug: null },
  { name: "Pune", slug: null },
  { name: "Hyderabad", slug: "hyderabad" },
  { name: "Bangalore", slug: "bangalore" },
  { name: "Chennai", slug: "chennai" },
  { name: "Coimbatore", slug: "coimbatore" },
  { name: "Kochi", slug: null },
] as const;

export function IndiaMapGraphic() {
  return (
    <svg
      viewBox="0 0 240 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Pan-India relocation network map"
      className="h-44 w-auto shrink-0 select-none"
    >
      {/* Full India silhouette */}
      <path
        d="M95 14L112 18L124 30L122 44L138 56L154 68L178 68L194 64L214 70L220 84L204 94L198 110L188 104L172 98L168 114L156 132L142 152L126 176L114 206L104 238L94 246L82 222L72 192L58 164L52 136L32 124L22 108L38 98L34 86L52 80L64 64L74 44L84 26L95 14Z"
        fill="#E8F1FF"
        stroke="#93B8F5"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Pan-India dashed corridor lines connecting major hubs */}
      <g stroke="#0052CC" strokeWidth="1.25" strokeDasharray="3 3" opacity="0.85">
        {/* North & West corridors */}
        <line x1="94" y1="68" x2="82" y2="86" />
        <line x1="82" y1="86" x2="54" y2="112" />
        <line x1="94" y1="68" x2="168" y2="114" />
        <line x1="54" y1="112" x2="58" y2="150" />
        <line x1="58" y1="150" x2="68" y2="162" />
        <line x1="68" y1="162" x2="104" y2="164" />
        {/* East & Central corridors */}
        <line x1="168" y1="114" x2="104" y2="164" />
        <line x1="168" y1="114" x2="118" y2="200" />
        {/* South hub corridors */}
        <line x1="104" y1="164" x2="90" y2="198" />
        <line x1="90" y1="198" x2="118" y2="200" />
        <line x1="90" y1="198" x2="86" y2="218" />
        <line x1="86" y1="218" x2="80" y2="226" />
        <line x1="118" y1="200" x2="86" y2="218" />
      </g>

      {/* City Pins */}
      {/* Delhi NCR */}
      <circle cx="94" cy="68" r="4.5" fill="#0B2D71" stroke="#FFFFFF" strokeWidth="1.4" />
      <text x="101" y="66" fill="#0B2D71" fontSize="8" fontWeight="700">Delhi</text>

      {/* Jaipur */}
      <circle cx="82" cy="86" r="3.8" fill="#0052CC" stroke="#FFFFFF" strokeWidth="1.3" />

      {/* Ahmedabad */}
      <circle cx="54" cy="112" r="4" fill="#0052CC" stroke="#FFFFFF" strokeWidth="1.3" />
      <text x="20" y="114" fill="#0B2D71" fontSize="7.5" fontWeight="600">Ahd</text>

      {/* Kolkata */}
      <circle cx="168" cy="114" r="4.5" fill="#0B2D71" stroke="#FFFFFF" strokeWidth="1.4" />
      <text x="174" y="116" fill="#0B2D71" fontSize="8" fontWeight="700">Kolkata</text>

      {/* Mumbai */}
      <circle cx="58" cy="150" r="4.5" fill="#0B2D71" stroke="#FFFFFF" strokeWidth="1.4" />
      <text x="22" y="152" fill="#0B2D71" fontSize="8" fontWeight="700">Mumbai</text>

      {/* Pune */}
      <circle cx="68" cy="162" r="3.8" fill="#0052CC" stroke="#FFFFFF" strokeWidth="1.3" />

      {/* Hyderabad */}
      <circle cx="104" cy="164" r="4.5" fill="#0052CC" stroke="#FFFFFF" strokeWidth="1.4" />
      <text x="111" y="166" fill="#0B2D71" fontSize="8" fontWeight="700">Hyd</text>

      {/* Bangalore */}
      <circle cx="90" cy="198" r="5" fill="#0B2D71" stroke="#FFFFFF" strokeWidth="1.5" />
      <text x="61" y="196" fill="#0B2D71" fontSize="8" fontWeight="700">Blr</text>

      {/* Chennai */}
      <circle cx="118" cy="200" r="5" fill="#0052CC" stroke="#FFFFFF" strokeWidth="1.5" />
      <text x="125" y="203" fill="#0B2D71" fontSize="8" fontWeight="700">Chennai</text>

      {/* Coimbatore */}
      <circle cx="86" cy="218" r="4" fill="#0052CC" stroke="#FFFFFF" strokeWidth="1.3" />

      {/* Kochi */}
      <circle cx="80" cy="226" r="3.5" fill="#0052CC" stroke="#FFFFFF" strokeWidth="1.2" />
    </svg>
  );
}
