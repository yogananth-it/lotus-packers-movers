export interface ServiceItem {
  slug: string;
  name: string;
  shortTitle: string;
  image: string;
  imageAlt: string;
  tagline: string;
  heroDescription: string;
  introduction: string;
  features: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  whyLotus: string[];
  benefits: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
  seo: {
    title: string;
    description: string;
  };
}

export const services: ServiceItem[] = [
  {
    slug: "household-shifting",
    name: "House Shifting",
    shortTitle: "Home Relocation",
    image: "/images/service-household.png",
    imageAlt: "Lotus Packers & Movers wrapping household furniture and cartons safely",
    tagline: "Safe, damage-free apartment and villa shifting with multi-layer packing.",
    heroDescription:
      "End-to-end house shifting with multi-layer protective packing, careful furniture dismantling, and reliable door-to-door delivery.",
    introduction:
      "Moving a home requires protecting fragile glassware, heavy appliances, solid-wood furniture, and everyday family essentials. Our House Shifting team brings heavy-duty 5-ply cartons, bubble wrap, foam sheets, and stretch film, labels every box by room, and coordinates smoothly from apartment pickup to final placement in your new home.",
    features: [
      {
        title: "Multi-Layer Protective Packing",
        description:
          "Corrugated sheets, bubble wrap, foam padding, and stretch film for crockery, mirrors, TVs, and sofas.",
      },
      {
        title: "Furniture & Appliance Handling",
        description:
          "Systematic disassembly and reassembly of beds, wardrobes, dining tables, and washing machines.",
      },
      {
        title: "Room-Wise Carton Labeling",
        description:
          "Clear inventory tags by room and priority so unpacking at your destination is fast and stress-free.",
      },
      {
        title: "Dedicated Move Coordinator",
        description:
          "One point of contact for society permissions, pickup timing, transit updates, and final handover.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Free Pre-Move Quote",
        description: "Share your home size, pickup, drop city, and target date for an itemized estimate.",
      },
      {
        step: "02",
        title: "Systematic Home Packing",
        description: "Trained crew arrives with cartons, wraps, and tapes to pack every room safely.",
      },
      {
        step: "03",
        title: "Secure Loading & Transit",
        description: "Balanced stacking inside weather-protected closed trucks with lashing straps.",
      },
      {
        step: "04",
        title: "Unloading & Placement",
        description: "Unload items into designated rooms, unpack essentials, and clear packing debris.",
      },
    ],
    whyLotus: [
      "Trained packing specialists using clean, multi-layer cushioning materials.",
      "Transparent written estimates upfront with zero surprise move-day extras.",
      "Familiarity with apartment society lift slots and gate-pass guidelines.",
      "Optional transit insurance guidance for high-value household goods.",
    ],
    benefits: [
      "Lower risk of scratches, dents, and fragile breakage.",
      "Save days of exhausting manual packing and heavy lifting.",
      "Predictable schedule for families and working professionals.",
      "Smooth settling-in with labeled boxes and basic furniture reassembly.",
    ],
    faqs: [
      {
        question: "How much does house shifting cost in Chennai, Bangalore, Hyderabad, or Coimbatore?",
        answer:
          "House shifting charges depend on home size (1BHK, 2BHK, 3BHK, or villa), total item volume, distance, floor/lift access, and packing grade. Share your route for a transparent itemized quote.",
      },
      {
        question: "Do you bring all cartons and packing materials on moving day?",
        answer:
          "Yes. Our crew brings 5-ply cartons, bubble wrap, foam sheets, corrugated rolls, stretch film, and sealing tape as part of your relocation plan.",
      },
      {
        question: "Do you dismantle and reassemble beds, wardrobes, and dining tables?",
        answer:
          "Yes. Standard carpentry dismantling at origin and reassembly at destination is included when specified in your quotation.",
      },
      {
        question: "How are fragile items like LED TVs, glass tables, and crockery protected?",
        answer:
          "Glassware is wrapped individually with dividers, while LED TVs and glass tops receive foam corner guards, corrugated shielding, and upright placement.",
      },
      {
        question: "How early should I book my house shifting slot?",
        answer:
          "Booking 4 to 7 days in advance is recommended—especially for weekends and month-end dates—though urgent local moves can often be accommodated.",
      },
      {
        question: "Is transit insurance available for household relocation?",
        answer:
          "Yes, we offer guidance on comprehensive or declared-value transit coverage for local and intercity moves.",
      },
    ],
    relatedSlugs: ["local-shifting", "intercity-relocation", "packing-unpacking", "vehicle-transportation"],
    seo: {
      title: "House Shifting Services | Lotus Packers & Movers",
      description:
        "Safe and reliable house shifting services for apartments and villas. Multi-layer packing, furniture handling, and door-to-door delivery by Lotus Packers & Movers.",
    },
  },
  {
    slug: "office-relocation",
    name: "Office Shifting",
    shortTitle: "Corporate & Office Moves",
    image: "/images/service-office.png",
    imageAlt: "Lotus Packers & Movers wrapping office chairs and sealing cartons",
    tagline: "Low-downtime commercial moves for offices, IT workspaces, and clinics.",
    heroDescription:
      "Structured IT equipment packing, workstation dismantling, and weekend or after-hours execution to keep business operations running smoothly.",
    introduction:
      "An office relocation succeeds when your team walks in ready to work with zero missing assets. Lotus Packers & Movers plans commercial moves around commercial building loading bays, IT asset protection, and department-wise crate numbering so teams resume work quickly.",
    features: [
      {
        title: "Anti-Static IT & Monitor Packing",
        description:
          "Cushioned sleeves and anti-static wraps for monitors, desktops, servers, printers, and conference AV gear.",
      },
      {
        title: "Department-Wise Asset Tagging",
        description:
          "Structured box and workstation numbering aligned with your new floor plan.",
      },
      {
        title: "Weekend & After-Hours Execution",
        description:
          "Flexible scheduling outside office hours to minimize business downtime.",
      },
      {
        title: "Modular Workstation Handling",
        description:
          "Careful dismantling and refitting of desks, chairs, cubicles, and filing cabinets.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Site Survey & Floor Mapping",
        description: "Assess IT assets, workstation count, freight elevators, and building permits.",
      },
      {
        step: "02",
        title: "Tagging & Crate Plan",
        description: "Assign zone labels to desks, records, and IT peripherals.",
      },
      {
        step: "03",
        title: "Scheduled Commercial Transfer",
        description: "Move assets in sequence using padded carts and closed trucks.",
      },
      {
        step: "04",
        title: "Bay Placement & Handover",
        description: "Place workstations and IT crates in marked zones for quick IT setup.",
      },
    ],
    whyLotus: [
      "Experience handling tech parks, IT corridors, and commercial tower access norms.",
      "Dedicated move supervisor coordinating directly with your admin and IT leads.",
      "Confidential, sealed handling for office archives and physical records.",
      "Scalable crew sizes for boutique studios up to multi-floor offices.",
    ],
    benefits: [
      "Minimal interruption to staff productivity and client deadlines.",
      "Lower risk of damage to sensitive monitors, racks, and electronics.",
      "Faster Monday-morning setup with floor-plan-matched labeling.",
      "Clear commercial quotation and single-point coordination.",
    ],
    faqs: [
      {
        question: "Can you execute our office shifting over a weekend or overnight?",
        answer:
          "Yes. Weekend and evening commercial moves are standard so your team avoids weekday downtime.",
      },
      {
        question: "How do you protect computers, monitors, and networking equipment?",
        answer:
          "We use anti-static bubble sheets, screen guards, and partitioned cartons loaded separately from heavy furniture.",
      },
      {
        question: "Do you handle dismantling and reassembly of modular workstations?",
        answer:
          "Yes, our crew dismantles conference tables, modular desks, and storage racks and reassembles them at the new office.",
      },
      {
        question: "How are office files and confidential documents packed?",
        answer:
          "Records are packed in numbered, sealed cartons by department so nothing is mixed or misplaced.",
      },
      {
        question: "Do you assist with commercial building NOCs and lift permissions?",
        answer:
          "We share truck numbers, crew details, and schedules ahead of time so your facility team can obtain building permits smoothly.",
      },
      {
        question: "How is office relocation priced?",
        answer:
          "Pricing depends on workstation count, IT equipment volume, distance, elevator access, and whether weekend/night crew slots are needed.",
      },
    ],
    relatedSlugs: ["packing-unpacking", "local-shifting", "intercity-relocation", "household-shifting"],
    seo: {
      title: "Office Shifting Services | Lotus Packers & Movers",
      description:
        "Efficient office shifting services with IT asset protection, workstation dismantling, and weekend execution by Lotus Packers & Movers.",
    },
  },
  {
    slug: "local-shifting",
    name: "Local Shifting",
    shortTitle: "Intra-City Moves",
    image: "/images/service-local-intercity.png",
    imageAlt: "Lotus Packers & Movers crew loading and carrying moving boxes for local shift",
    tagline: "Fast, same-day city moves with right-sized closed trucks and skilled crew.",
    heroDescription:
      "Smooth intra-city shifting within Chennai, Bangalore, Hyderabad, Coimbatore, and surrounding neighborhoods.",
    introduction:
      "Even a short move across town needs proper wrapping and careful stair or lift handling. Our Local Shifting service pairs right-sized closed trucks with local crews who know city traffic windows, narrow residential streets, and apartment association rules.",
    features: [
      {
        title: "Same-Day Completion",
        description: "Most 1BHK to 3BHK local moves are packed, transported, and unloaded in one day.",
      },
      {
        title: "Right-Sized Closed Fleet",
        description: "Compact city trucks for narrow lanes or larger closed carriers matched to your volume.",
      },
      {
        title: "Protective Wrapping Included",
        description: "Blanket, stretch-film, and corner protection even for short intra-city trips.",
      },
      {
        title: "Apartment Society Ready",
        description: "Careful lift and corridor protection aligned with gated-community timings.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Quick Route & Volume Check",
        description: "Share room count, floor/lift access, and pickup/drop neighborhoods.",
      },
      {
        step: "02",
        title: "Morning Arrival & Packing",
        description: "Crew packs loose household items and wraps furniture and appliances.",
      },
      {
        step: "03",
        title: "Direct City Transit",
        description: "Direct point-to-point transport without unnecessary hub transfers.",
      },
      {
        step: "04",
        title: "Room Placement",
        description: "Unloading and basic placement in your new home before sign-off.",
      },
    ],
    whyLotus: [
      "Local route awareness avoids peak congestion and gate delays.",
      "Clean, weatherproof closed-body trucks.",
      "Transparent fixed local packages when inventory and floor access are shared upfront.",
      "Available on weekdays, weekends, and morning slots.",
    ],
    benefits: [
      "Finish your intra-city move in a single day without taking multiple days off.",
      "Protect appliances and wooden furniture in tight lifts and staircases.",
      "Reliable crew support from packing through unloading.",
    ],
    faqs: [
      {
        question: "How long does a local 2BHK shifting job usually take?",
        answer:
          "Most local 2BHK moves complete within 5 to 8 hours end-to-end depending on packing scope, lift access, and city traffic.",
      },
      {
        question: "Do I still need packing for a short 5 km local move?",
        answer:
          "Yes—we strongly recommend furniture wrapping and fragile carton packing even on short trips, as scuffs typically occur on stairs, lifts, and braking.",
      },
      {
        question: "What if my street is too narrow for a full-size truck?",
        answer:
          "We assign compact closed pickup trucks suited to narrow residential lanes or coordinate shuttle loading if required.",
      },
      {
        question: "Can I book local shifting on Saturday or Sunday?",
        answer:
          "Yes, we operate 7 days a week including weekends and holidays. Booking a few days early helps secure preferred morning slots.",
      },
      {
        question: "Are loading and unloading included in local shifting?",
        answer:
          "Yes, trained loading at pickup and unloading/placement at destination are included in full local shifting packages.",
      },
      {
        question: "Are there extra charges for upper floors without a lift?",
        answer:
          "Floor access is factored transparently into your written quote upfront when you tell us whether a service lift is available.",
      },
    ],
    relatedSlugs: ["household-shifting", "packing-unpacking", "office-relocation", "intercity-relocation"],
    seo: {
      title: "Local Shifting Services | Lotus Packers & Movers",
      description:
        "Fast, safe local shifting services within Chennai, Bangalore, Hyderabad, and Coimbatore. Same-day city moves with Lotus Packers & Movers.",
    },
  },
  {
    slug: "intercity-relocation",
    name: "Intercity Shifting",
    shortTitle: "City-to-City & Domestic Moves",
    image: "/images/service-local-intercity.png",
    imageAlt: "Lotus Packers & Movers crew handling intercity doorstep loading and delivery",
    tagline: "Scheduled city-to-city and pan-India moves with highway-grade protection.",
    heroDescription:
      "Seamless intercity and domestic relocation connecting Chennai, Bangalore, Hyderabad, Coimbatore, Pune, Mumbai, Delhi NCR, and beyond.",
    introduction:
      "Relocating between cities demands highway-grade multi-layer packing, moisture-barrier wrapping, and clear dispatch communication. Whether you are moving across southern corridors or pan-India, one accountable team manages your consignment from origin packing to destination delivery.",
    features: [
      {
        title: "Highway-Grade Multi-Layer Packing",
        description: "Double cushioning, corrugated rolls, and waterproof film built for long road journeys.",
      },
      {
        title: "Dedicated & Part-Load Options",
        description: "Choose exclusive full-truck delivery for speed or shared containers for smaller loads.",
      },
      {
        title: "Documented Inventory Manifest",
        description: "Itemized consignment list and condition checks prepared at origin pickup.",
      },
      {
        title: "Proactive Transit Updates",
        description: "Regular status communication from dispatch through destination doorstep arrival.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Route & Volume Estimate",
        description: "Confirm origin city, destination city, load volume, and dedicated vs. shared preference.",
      },
      {
        step: "02",
        title: "Heavy-Duty Origin Packing",
        description: "Pack fragile, wooden, and electronic items with highway-grade cushioning.",
      },
      {
        step: "03",
        title: "Intercity Highway Transit",
        description: "Weather-sealed closed carrier dispatch with regular coordinator updates.",
      },
      {
        step: "04",
        title: "Destination Doorstep Delivery",
        description: "Unload, place furniture in rooms, and verify carton count at destination.",
      },
    ],
    whyLotus: [
      "Strong daily/scheduled corridors across Chennai, Bangalore, Hyderabad, Coimbatore, and major metros.",
      "Weatherproof closed containers protect against rain and road dust.",
      "Single-vendor accountability at both origin and destination.",
      "Easy bundling with car or bike transportation.",
    ],
    benefits: [
      "Avoid coordinating separate packers and destination unloaders.",
      "Predictable transit windows on popular city-to-city lanes.",
      "Reduced damage risk across long highway stretches.",
    ],
    faqs: [
      {
        question: "How long does intercity delivery take between Chennai, Bangalore, and Hyderabad?",
        answer:
          "Dedicated trucks on major South India corridors typically deliver within 1 to 2 days; shared part-load shipments take 2 to 4 days, and pan-India routes take 4 to 8 days.",
      },
      {
        question: "What is the difference between dedicated truck and part-load intercity shifting?",
        answer:
          "A dedicated truck carries only your consignment for the fastest direct arrival. Part-load shares container space along the route to reduce cost for smaller shipments.",
      },
      {
        question: "Can I bundle my car or two-wheeler with my intercity household move?",
        answer:
          "Yes, we coordinate vehicle carrier transport aligned with your household delivery window.",
      },
      {
        question: "Is door-to-door delivery available across all major Indian cities?",
        answer:
          "Yes. We provide complete door-to-door pickup and delivery across major metros and tier-2 cities nationwide.",
      },
      {
        question: "How do you protect goods against rain and humidity during interstate transit?",
        answer:
          "All long-distance consignments are stretch-wrapped with moisture barriers and moved in closed-body weatherproof containers.",
      },
      {
        question: "Do you provide transit insurance for intercity moves?",
        answer:
          "Yes, we help arrange transit coverage options based on your declared goods value before dispatch.",
      },
    ],
    relatedSlugs: ["household-shifting", "vehicle-transportation", "packing-unpacking", "local-shifting"],
    seo: {
      title: "Intercity Shifting Services | Lotus Packers & Movers",
      description:
        "Fast, scheduled intercity and domestic shifting across Chennai, Bangalore, Hyderabad, Coimbatore & pan-India routes by Lotus Packers & Movers.",
    },
  },
  {
    slug: "vehicle-transportation",
    name: "Vehicle Shifting",
    shortTitle: "Car & Bike Transport",
    image: "/images/service-vehicle.png",
    imageAlt: "Lotus Packers & Movers wrapping a two-wheeler safely in bubble wrap",
    tagline: "Specialized carriers and 3-layer protective wrapping for cars, bikes, and scooters.",
    heroDescription:
      "Safe door-to-door car and two-wheeler transportation across India using hydraulic ramps, wheel locks, foam wrapping, and condition reports.",
    introduction:
      "Driving long distances wears down your car or bike and adds highway fatigue. Our Vehicle Shifting service safely transports hatchbacks, sedans, SUVs, motorcycles, and scooters inside specialized carriers—combining hydraulic ramps and wheel chocks for cars with 3-layer scratch-proof wrapping for two-wheelers.",
    features: [
      {
        title: "Hydraulic Car Carriers & Wheel Locks",
        description: "Smooth roll-on/roll-off loading with four-point wheel chocks and soft straps for cars and SUVs.",
      },
      {
        title: "3-Layer Two-Wheeler Wrapping",
        description: "Foam sheet, bubble wrap, and corrugated protection over fuel tanks, panels, mirrors, and visors for bikes and EV scooters.",
      },
      {
        title: "Pre-Dispatch Condition Report",
        description: "Joint walkaround checklist recording odometer reading, fuel level, and exterior condition at pickup.",
      },
      {
        title: "Door-to-Door Coordination",
        description: "Convenient pickup from your home and documented handover at your destination city.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Vehicle Model & Route Quote",
        description: "Share your car or two-wheeler model, origin, destination, and target pickup date.",
      },
      {
        step: "02",
        title: "Inspection, Wrapping & Docs",
        description: "Verify RC/insurance copies, sign the condition sheet, and wrap two-wheelers securely.",
      },
      {
        step: "03",
        title: "Carrier Loading & Transit",
        description: "Lock your car or upright bike inside the carrier with regular milestone updates.",
      },
      {
        step: "04",
        title: "Inspection & Key Handover",
        description: "Verify condition against the pickup checklist before final delivery sign-off.",
      },
    ],
    whyLotus: [
      "Vehicles are transported on specialized carriers—never driven on highways.",
      "Dedicated handling standards for both four-wheelers and two-wheelers (including EVs).",
      "Transparent document checklist (RC copy, valid insurance, ID proof).",
      "Easy to book standalone or alongside house shifting.",
    ],
    benefits: [
      "Zero extra highway mileage, toll bills, or driving fatigue.",
      "Protection from rain, gravel, and transit scratches.",
      "Documented accountability from pickup to doorstep delivery.",
    ],
    faqs: [
      {
        question: "How much does car and bike shifting cost?",
        answer:
          "Pricing depends on vehicle type (bike, scooter, hatchback, sedan, or SUV), distance between cities, and enclosed vs. standard carrier availability. Share your route for a fixed estimate.",
      },
      {
        question: "Can I transport my car or bike from Chennai to Bangalore safely?",
        answer:
          "Yes. Chennai to Bangalore is one of our most frequent vehicle corridors with dedicated carriers and 1 to 2 day typical transit.",
      },
      {
        question: "Will my car be driven on the highway to the destination?",
        answer:
          "No. Cars are transported on hydraulic car carrier trailers and only maneuvered short distances for loading and final handover.",
      },
      {
        question: "How are motorcycles and electric scooters protected during transit?",
        answer:
          "Two-wheelers receive 3-layer wrapping (foam, bubble wrap, and corrugated sheets) and are lashed upright with soft straps so panels never touch metal.",
      },
      {
        question: "What documents are required for car or bike transportation?",
        answer:
          "Copies of the Registration Certificate (RC), valid insurance policy, PUC (if applicable), and owner ID proof.",
      },
      {
        question: "How much fuel should remain in the tank before pickup?",
        answer:
          "Keep roughly 15–20% fuel for cars and minimal fuel for bikes so loading/unloading maneuvers stay safe under carrier norms.",
      },
    ],
    relatedSlugs: ["intercity-relocation", "household-shifting", "packing-unpacking", "local-shifting"],
    seo: {
      title: "Vehicle Shifting Services (Car & Bike) | Lotus Packers & Movers",
      description:
        "Safe car and bike shifting services across India with hydraulic carriers, 3-layer two-wheeler wrapping, and inspection reports by Lotus Packers & Movers.",
    },
  },
  {
    slug: "packing-unpacking",
    name: "Packing & Unpacking",
    shortTitle: "Professional Packing",
    image: "/images/service-packing.png",
    imageAlt: "Lotus Packers & Movers taping cartons and bubble wrapping fragile items",
    tagline: "5-ply cartons, bubble wrap, fragile crating, and organized unpacking.",
    heroDescription:
      "Hire trained packers with quality materials—whether you need full-home packing, fragile-only crating, or destination unpacking.",
    introduction:
      "Packing quality determines moving safety. Whether booked alongside transport or as a standalone service, our Packing & Unpacking team arrives with 5-ply cartons, bubble rolls, foam sheets, stretch film, and room-wise inventory labels to protect everything from delicate glassware to appliances.",
    features: [
      {
        title: "Material Matched to Every Item",
        description: "5-ply cartons for books and kitchenware, foam & bubble wrap for glassware, and stretch film for furniture.",
      },
      {
        title: "Custom Fragile Protection",
        description: "Extra padding for chandeliers, glass dining tops, artwork, mirrors, and home electronics.",
      },
      {
        title: "Clear Inventory Labeling",
        description: "Every carton labeled with room name, contents summary, and handling icons.",
      },
      {
        title: "Unpacking & Carton Clearing",
        description: "Careful post-move unboxing onto counters/shelves and tidy flattening of used cartons.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Material Estimation",
        description: "Assess carton counts, wrap rolls, and fragile protection requirements.",
      },
      {
        step: "02",
        title: "Room-Wise Packing",
        description: "Pack non-essentials first, followed by kitchenware, electronics, and wardrobes.",
      },
      {
        step: "03",
        title: "Double-Tape & Label",
        description: "Seal box seams securely and apply clear room and fragile labels.",
      },
      {
        step: "04",
        title: "Post-Move Unpacking",
        description: "Unpack essentials neatly at destination and clear away wrapping debris.",
      },
    ],
    whyLotus: [
      "Saves days of DIY box hunting and tiring wrapping work.",
      "High-density 5-ply boxes that won't crush when stacked.",
      "Available standalone or bundled with full house/office shifting.",
      "Neat, respectful packing crew inside your home.",
    ],
    benefits: [
      "Dramatically lower breakage risk for crockery and electronics.",
      "Uniform, stackable boxes speed up loading and unloading.",
      "Settle into your new home quickly without living out of boxes.",
    ],
    faqs: [
      {
        question: "Do you offer standalone packing and unpacking if I already have transport?",
        answer:
          "Yes. You can book our professional packing crew and materials independently—or book unpacking-only support after arrival.",
      },
      {
        question: "What packing materials do Lotus Packers & Movers use?",
        answer:
          "We use 5-ply corrugated boxes, bubble wrap, EPE foam sheets, corrugated rolls, stretch film, and heavy-duty adhesive tapes.",
      },
      {
        question: "How is fragile kitchen crockery packed?",
        answer:
          "Each plate, glass, and bowl is individually wrapped in foam or bubble sheets and packed vertically with cushioned dividers.",
      },
      {
        question: "Do you pack clothes and mattresses cleanly?",
        answer:
          "Yes. Mattresses are sealed in protective stretch/poly covers, and folded clothes are packed in clean lined cartons.",
      },
      {
        question: "Do you clear used cartons after unpacking?",
        answer:
          "Yes, when unpacking is included, our team flattens and clears wrapping waste before completing handover.",
      },
      {
        question: "How long does packing a 2BHK or 3BHK home take?",
        answer:
          "A standard 2BHK typically takes 3 to 5 hours to pack thoroughly; a 3BHK takes 4 to 6 hours depending on fragile volume.",
      },
    ],
    relatedSlugs: ["household-shifting", "office-relocation", "local-shifting", "intercity-relocation"],
    seo: {
      title: "Packing & Unpacking Services | Lotus Packers & Movers",
      description:
        "Professional packing and unpacking services with 5-ply cartons, bubble wrap, and fragile cushioning from Lotus Packers & Movers.",
    },
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((s) => s.slug === slug);
}

export function getRelatedServices(slugs: string[]): ServiceItem[] {
  return slugs
    .map((slug) => getServiceBySlug(slug))
    .filter((s): s is ServiceItem => Boolean(s));
}
