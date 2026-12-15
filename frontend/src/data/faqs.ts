export interface FaqItem {
  question: string;
  answer: string;
  category: "Booking & Pricing" | "Packing & Safety" | "Transit & Vehicles" | "Corporate & Storage";
}

export const allFaqs: FaqItem[] = [
  {
    category: "Booking & Pricing",
    question: "How is the moving quotation calculated?",
    answer:
      "Quotes depend on shipment volume (1BHK, 2BHK, 3BHK, or specific items), origin-to-destination distance, packing material grade, floor/lift access at both ends, and whether you choose a dedicated truck or shared container.",
  },
  {
    category: "Booking & Pricing",
    question: "How far in advance should I schedule my relocation?",
    answer:
      "We recommend booking 4 to 7 days in advance—especially for weekends and month-end dates. Urgent local moves can often be arranged with shorter notice depending on truck availability.",
  },
  {
    category: "Booking & Pricing",
    question: "Are there any hidden charges on moving day?",
    answer:
      "No. Once your inventory, floor access, and street distance for truck parking are confirmed in the written estimate, there are no surprise add-ons.",
  },
  {
    category: "Packing & Safety",
    question: "What packing materials do Lotus Packers & Movers use?",
    answer:
      "We use 5-ply corrugated cartons, high-density bubble wrap, foam sheets, corrugated rolls, stretch film, and heavy-duty adhesive tapes—plus custom crating for extra-fragile pieces when required.",
  },
  {
    category: "Packing & Safety",
    question: "Do you dismantle and reassemble beds, wardrobes, and appliances?",
    answer:
      "Yes. Standard carpentry dismantling and reassembly for beds, dining tables, and modular wardrobes is included when specified in your move plan. Specialized AC/RO plumbing uninstallation can be coordinated or pre-arranged.",
  },
  {
    category: "Packing & Safety",
    question: "How are fragile kitchenware, mirrors, and LED TVs protected?",
    answer:
      "Glassware and plates are individually cushioned and packed vertically with dividers. Mirrors and TVs receive foam corner protectors, corrugated shielding, and vertical upright placement inside the carrier.",
  },
  {
    category: "Transit & Vehicles",
    question: "Can I transport my car or two-wheeler along with household goods?",
    answer:
      "Yes. Vehicles are moved in dedicated car/bike carriers equipped with wheel chocks and soft straps, synchronized with your household delivery window.",
  },
  {
    category: "Transit & Vehicles",
    question: "How long does intercity delivery take?",
    answer:
      "Regional southern routes (such as Bangalore–Chennai or Bangalore–Hyderabad) typically take 1–2 days on dedicated trucks and 2–4 days on shared loads. Longer cross-India routes take 4–8 days.",
  },
  {
    category: "Transit & Vehicles",
    question: "Is transit insurance available for long-distance moves?",
    answer:
      "Yes. We guide customers on transit coverage options based on declared household value so you have financial peace of mind over highway distances.",
  },
  {
    category: "Corporate & Storage",
    question: "Can you carry out office relocations on weekends or after hours?",
    answer:
      "Yes. Weekend and overnight office moves are standard practice so your team experiences minimal weekday disruption.",
  },
  {
    category: "Corporate & Storage",
    question: "What items cannot be loaded in moving trucks?",
    answer:
      "For safety and regulatory compliance, we cannot transport flammable items, cooking gas cylinders, hazardous chemicals, live plants on long hauls, cash, jewelry, or original legal documents—please carry valuables personally.",
  },
];

export const homepageFaqs = allFaqs.slice(0, 6);
