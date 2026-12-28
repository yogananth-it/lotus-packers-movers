export interface FaqItem {
  question: string;
  answer: string;
  category: "Booking & Pricing" | "City & Home Shifting" | "Packing & Office Moves" | "Vehicle & Intercity";
}

export const allFaqs: FaqItem[] = [
  {
    category: "Booking & Pricing",
    question: "How is moving pricing calculated by packers and movers?",
    answer:
      "Relocation pricing is calculated based on shipment volume (1BHK, 2BHK, 3BHK, or individual items), distance between pickup and drop locations, packing material grade, floor or lift availability, and dedicated vs. shared carrier selection.",
  },
  {
    category: "Booking & Pricing",
    question: "How do I find reliable packers and movers for a safe move?",
    answer:
      "Look for transparent written estimates, multi-layer packing materials (5-ply cartons, bubble wrap, stretch film), closed-body weatherproof trucks, clear contact details, and a dedicated coordinator who tracks your move from pickup to delivery.",
  },
  {
    category: "City & Home Shifting",
    question: "Which cities does Lotus Packers & Movers serve?",
    answer:
      "We have dedicated local teams in Chennai, Bangalore, Hyderabad, and Coimbatore, along with scheduled intercity and pan-India relocation routes connecting Delhi NCR, Mumbai, Pune, Ahmedabad, Kolkata, Jaipur, Kochi, and major towns.",
  },
  {
    category: "City & Home Shifting",
    question: "Do you handle house shifting in Chennai, Bangalore, Hyderabad, and Coimbatore?",
    answer:
      "Yes. Our local crews operate daily across residential neighborhoods, apartments, and gated communities in Chennai, Bangalore, Hyderabad, and Coimbatore—both for intra-city shifting and long-distance moves.",
  },
  {
    category: "Booking & Pricing",
    question: "How far in advance should I book my move?",
    answer:
      "We recommend booking 4 to 7 days ahead—especially for weekends and month-end dates when slots fill quickly. Urgent local shifts can often be arranged with shorter notice depending on truck availability.",
  },
  {
    category: "Booking & Pricing",
    question: "What is included in a standard moving package?",
    answer:
      "A full-service relocation package includes packing crew, 5-ply cartons and protective wraps, careful loading, closed-truck transportation, unloading at destination, and basic furniture dismantling/reassembly when specified.",
  },
  {
    category: "Vehicle & Intercity",
    question: "How long do local and intercity relocation deliveries take?",
    answer:
      "Most local intra-city shifts complete on the same day (5 to 8 hours). Regional southern intercity moves (such as Chennai–Bangalore or Bangalore–Hyderabad) take 1 to 2 days on dedicated trucks and 2 to 4 days on shared loads.",
  },
  {
    category: "Vehicle & Intercity",
    question: "Do you offer complete door-to-door relocation?",
    answer:
      "Yes. Every booking covers pickup right from your current doorstep or apartment floor and delivery directly to your destination address—no hub pickups required.",
  },
  {
    category: "Packing & Office Moves",
    question: "What packing materials do you use to prevent transit damage?",
    answer:
      "We use 5-ply corrugated boxes, bubble wrap, foam sheets, corrugated rolls, moisture-resistant stretch film, and heavy-duty tapes, plus custom edge protection for TVs, mirrors, and glass furniture.",
  },
  {
    category: "Packing & Office Moves",
    question: "Can you handle office relocation and IT equipment shifting?",
    answer:
      "Yes. We move startups, corporate offices, and clinics using anti-static wraps for monitors and computers, department-wise crate labeling, modular desk dismantling, and weekend or after-hours execution.",
  },
  {
    category: "Vehicle & Intercity",
    question: "How is car and bike shifting priced?",
    answer:
      "Vehicle shifting cost depends on the vehicle category (scooter, motorcycle, hatchback, sedan, or SUV), city-to-city distance, and carrier schedule. You receive an upfront fixed quote before pickup.",
  },
  {
    category: "Vehicle & Intercity",
    question: "Can you shift my car or bike from Chennai to Bangalore?",
    answer:
      "Yes. Chennai to Bangalore is one of our primary corridors. Cars move on hydraulic carriers with wheel chocks, and two-wheelers receive 3-layer foam/bubble wrapping with condition checklists at both ends.",
  },
  {
    category: "Packing & Office Moves",
    question: "Can I book standalone packing and unpacking services?",
    answer:
      "Yes. If you already arranged transport—or only need expert unpacking after arrival—you can hire our trained packing crew and materials separately.",
  },
  {
    category: "Booking & Pricing",
    question: "Do you operate on weekends and public holidays?",
    answer:
      "Yes, we operate Monday through Sunday from 8:00 AM to 9:00 PM, including weekend home shifts and after-hours commercial moves.",
  },
  {
    category: "Booking & Pricing",
    question: "How can I get a free moving quote?",
    answer:
      "Fill out the quick quote form on our website with your Moving From, Moving To, Moving Date, and Service type—or call/WhatsApp us directly at +91 91501 98550 for an instant estimate.",
  },
];

export const homepageFaqs = allFaqs.slice(0, 5);
