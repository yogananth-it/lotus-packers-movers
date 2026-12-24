export function IndiaMapGraphic() {
  return (
    <svg
      viewBox="0 0 220 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="h-36 w-auto select-none"
    >
      {/* Stylized India silhouette */}
      <path
        d="M95 16L114 26L118 44L134 56L154 68L178 66L194 74L184 92L166 96L156 112L144 128L128 152L116 184L104 216L94 224L84 202L74 176L62 150L52 126L34 110L28 92L46 82L54 64L70 50L78 30L95 16Z"
        fill="#E8F1FF"
        stroke="#93B8F5"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Connecting corridor lines */}
      <path
        d="M104 142L88 176L112 178L104 142ZM88 176L84 196L112 178"
        stroke="#0052CC"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      {/* Hyderabad */}
      <circle cx="104" cy="142" r="5" fill="#0052CC" stroke="#FFFFFF" strokeWidth="1.5" />
      {/* Bangalore */}
      <circle cx="88" cy="176" r="5.5" fill="#0B2D71" stroke="#FFFFFF" strokeWidth="1.5" />
      {/* Chennai */}
      <circle cx="114" cy="178" r="5" fill="#0052CC" stroke="#FFFFFF" strokeWidth="1.5" />
      {/* Coimbatore */}
      <circle cx="84" cy="196" r="4.5" fill="#0052CC" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
}
