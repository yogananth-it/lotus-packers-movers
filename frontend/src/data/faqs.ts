export interface FaqItem {
  question: string;
  answer: string;
  category: "Booking & Pricing" | "City & Home Shifting" | "Packing & Office Moves" | "Vehicle & Intercity";
}

export const allFaqs: FaqItem[] = [
  {
    category: "Booking & Pricing",
    question: "How much do packers and movers charge for house shifting?",
    answer:
      "Packers and movers charges depend on house size, moving distance, quantity of goods, packing materials, and transportation requirements. Lotus Packers & Movers provides customized house shifting quotations for local and intercity relocation from Chennai, Bangalore, Hyderabad, and Coimbatore.",
  },
  {
    category: "Booking & Pricing",
    question: "How can I find reliable and affordable packers and movers near me?",
    answer:
      "Choose experienced packers and movers who offer professional packing, secure transportation, transparent quotations, and timely delivery. Lotus Packers & Movers provides house shifting, office relocation, and vehicle transportation services across Chennai and other major Indian cities.",
  },
  {
    category: "City & Home Shifting",
    question: "Which cities do Lotus Packers & Movers provide relocation services in?",
    answer:
      "We provide packers and movers services across Chennai, Bangalore, Hyderabad, Coimbatore, Pune, Mumbai, Delhi NCR, and other major cities, subject to service availability. Our relocation solutions include local shifting, intercity moving, household relocation, and office transportation.",
  },
  {
    category: "City & Home Shifting",
    question: "Do you provide house shifting services in Chennai, Bangalore, Hyderabad, and Coimbatore?",
    answer:
      "Yes. Lotus Packers & Movers offers professional house shifting services in Chennai, Bangalore, Hyderabad, and Coimbatore. We handle local home relocation, furniture packing, loading, unloading, and door-to-door household goods transportation.",
  },
  {
    category: "Booking & Pricing",
    question: "How do I book packers and movers for local and intercity relocation?",
    answer:
      "You can book Lotus Packers & Movers through our website, phone, or WhatsApp. Share your pickup location, destination, moving date, and shifting requirements to receive a customized quotation for local or intercity packers and movers services.",
  },
  {
    category: "City & Home Shifting",
    question: "What is included in professional house shifting services?",
    answer:
      "Our house shifting services include professional packing, furniture dismantling, appliance packing, loading, transportation, unloading, and unpacking. We use quality packing materials and protective wrapping to ensure safe household goods transportation.",
  },
  {
    category: "Vehicle & Intercity",
    question: "How long does house shifting take within a city or between cities?",
    answer:
      "Local house shifting is generally completed within the scheduled day, depending on the quantity of goods and accessibility. Intercity packers and movers services from Chennai to Bangalore, Hyderabad, Coimbatore, and other destinations depend on distance, route, and delivery schedules.",
  },
  {
    category: "Vehicle & Intercity",
    question: "Do you provide door-to-door household shifting services across India?",
    answer:
      "Yes. We provide door-to-door household shifting and domestic relocation services connecting Chennai, Bangalore, Hyderabad, Coimbatore, Pune, Mumbai, Delhi NCR, and other major cities, subject to location accessibility and service availability.",
  },
  {
    category: "Packing & Office Moves",
    question: "What packing materials are used to protect furniture, appliances, and fragile items?",
    answer:
      "Our professional packing services use bubble wrap, corrugated sheets, protective covers, sturdy cartons, and multi-layer packing techniques to safeguard furniture, glassware, electronics, appliances, and other household belongings during relocation.",
  },
  {
    category: "Packing & Office Moves",
    question: "Do you provide office relocation and commercial shifting services?",
    answer:
      "Yes. Lotus Packers & Movers provides office relocation and commercial shifting services, including workstation dismantling, office furniture packing, IT equipment handling, loading, transportation, and unloading to support smooth business relocation.",
  },
  {
    category: "Vehicle & Intercity",
    question: "How much does car transportation and bike shifting cost between cities?",
    answer:
      "Car transportation and bike shifting charges depend on vehicle type, transportation distance, pickup and delivery locations, carrier requirements, and protective packing. Contact Lotus Packers & Movers for a customized vehicle transportation quotation.",
  },
  {
    category: "Vehicle & Intercity",
    question: "Do you provide car transportation and bike shifting from Chennai to Bangalore and other cities?",
    answer:
      "Yes. We offer car transportation and bike shifting services from Chennai to Bangalore, Hyderabad, Coimbatore, Pune, Mumbai, and other destinations across India, with secure loading and protective vehicle handling.",
  },
  {
    category: "Packing & Office Moves",
    question: "Can I book packing and unpacking services without complete relocation?",
    answer:
      "Yes. You can hire professional packers for standalone packing and unpacking services, including furniture packing, appliance packing, fragile item protection, carton packing, and unpacking assistance without booking complete relocation.",
  },
  {
    category: "Booking & Pricing",
    question: "Do you provide weekend and scheduled relocation services for homes and offices?",
    answer:
      "Yes. We offer scheduled house shifting and office relocation services, with weekend and after-hours arrangements subject to availability. Our team coordinates packing, loading, and transportation schedules to support convenient relocation.",
  },
  {
    category: "Booking & Pricing",
    question: "How can I get a free quotation for house shifting, office relocation, or vehicle transportation?",
    answer:
      "Contact Lotus Packers & Movers through our website, phone, or WhatsApp to request a moving quotation. Share your pickup city, destination, moving date, house size, or vehicle details to receive a customized quotation for packers and movers services.",
  },
];

export const homepageFaqs = allFaqs.slice(0, 5);
