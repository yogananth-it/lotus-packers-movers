export interface ServiceItem {
  slug: string;
  name: string;
  shortTitle: string;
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
    name: "Household Shifting",
    shortTitle: "Home Relocation",
    tagline: "End-to-end packing, loading, transport, and unpacking for apartments and villas.",
    heroDescription:
      "Safe, organized household relocation with multi-layer protective packing for furniture, appliances, glassware, and personal belongings.",
    introduction:
      "Moving a home involves much more than transporting boxes—it means safeguarding memories, delicate electronics, modular furniture, and everyday essentials. Our household shifting service handles every stage with trained packers, clean transport vehicles, and a single coordinator from survey to final placement.",
    features: [
      {
        title: "Multi-Layer Protective Packing",
        description:
          "Corrugated sheets, bubble wrap, stretch film, and reinforced cartons tailored for fragile crockery, mirrors, and TVs.",
      },
      {
        title: "Appliance & Furniture Handling",
        description:
          "Careful disassembly and reassembly of beds, wardrobes, dining tables, and washing machines using proper tools.",
      },
      {
        title: "Room-by-Room Carton Labeling",
        description:
          "Clear inventory stickers by room and priority so unpacking at your new residence is effortless.",
      },
      {
        title: "Dedicated Move Coordinator",
        description:
          "One point of contact for pickup scheduling, transit updates, and doorstep delivery confirmation.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Free Pre-Move Assessment",
        description: "Share your inventory and move dates to receive a transparent, itemized quote.",
      },
      {
        step: "02",
        title: "Systematic Packing",
        description: "Our crew arrives with heavy-duty cartons, wraps, and tapes to pack every room securely.",
      },
      {
        step: "03",
        title: "Safe Loading & Transit",
        description: "Balanced stacking inside cushioned, weather-protected carriers with proper lashing.",
      },
      {
        step: "04",
        title: "Unloading & Placement",
        description: "Unload items into designated rooms, unpack essentials, and clear packing debris.",
      },
    ],
    whyLotus: [
      "Trained in-house packing practices with zero shortcuts on cushioning materials.",
      "Written estimate upfront with clear scope—no surprise charges at delivery.",
      "Careful coordination with apartment associations for lift and service-gate timings.",
      "Optional transit insurance guidance for high-value household goods.",
    ],
    benefits: [
      "Reduced risk of scratches, dents, and transit breakage.",
      "Save days of manual packing and heavy lifting.",
      "Predictable move-day schedule for families and working professionals.",
      "Smooth settling-in with labeled boxes and basic furniture reassembly.",
    ],
    faqs: [
      {
        question: "How early should I book household shifting?",
        answer:
          "Booking 4 to 7 days in advance is ideal—especially for month-end or weekend moves—though we also accommodate urgent local shifts subject to slot availability.",
      },
      {
        question: "Do you bring all packing materials on moving day?",
        answer:
          "Yes. Our crew brings corrugated boxes, bubble wrap, foam sheets, stretch film, wardrobe cartons, and sealing tape as specified in your estimate.",
      },
      {
        question: "Can you move fragile items like LED TVs, glass tables, and pooja mandirs?",
        answer:
          "Yes. Fragile items receive extra corner guards, foam cushioning, and custom corrugated or wooden crating when required for long-distance moves.",
      },
      {
        question: "Are transit insurance options available?",
        answer:
          "Yes, we offer guidance on comprehensive or declared-value transit coverage depending on whether your move is local or intercity.",
      },
    ],
    relatedSlugs: ["local-shifting", "intercity-relocation", "packing-unpacking", "loading-unloading"],
    seo: {
      title: "Household Shifting Services | Lotus Packers & Movers",
      description:
        "Trusted household shifting services for safe home relocation. Multi-layer packing, furniture handling, and timely delivery with Lotus Packers & Movers.",
    },
  },
  {
    slug: "office-relocation",
    name: "Office Relocation",
    shortTitle: "Corporate & Office Moves",
    tagline: "Low-downtime commercial moves for startups, corporate offices, and clinics.",
    heroDescription:
      "Structured IT equipment packing, workstation shifting, and weekend or after-hours execution to keep business disruption minimal.",
    introduction:
      "An office move succeeds when your team walks in on Monday morning and everything is ready to work. Lotus Packers & Movers plans commercial relocations around building access windows, IT asset security, and department-wise color coding so operations resume on schedule.",
    features: [
      {
        title: "Anti-Static IT & Server Packing",
        description:
          "Cushioned sleeves and anti-static wraps for monitors, desktops, printers, networking racks, and conference AV gear.",
      },
      {
        title: "Department-Wise Asset Tagging",
        description:
          "Structured crate numbering mapped to floor plans for fast workstation setup.",
      },
      {
        title: "Weekend & Night Execution",
        description:
          "Flexible scheduling outside peak business hours to minimize operational downtime.",
      },
      {
        title: "Modular Furniture Disassembly",
        description:
          "Careful dismantling and re-fitting of cubicles, conference tables, and filing cabinets.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Site Survey & Floor Mapping",
        description: "Assess IT assets, furniture volume, freight elevators, and loading bay permits.",
      },
      {
        step: "02",
        title: "Crates & Labeling Plan",
        description: "Assign zone tags to workstations, records, and server peripherals.",
      },
      {
        step: "03",
        title: "Scheduled Transfer",
        description: "Move assets in sequence using padded carts and enclosed trucks.",
      },
      {
        step: "04",
        title: "Zone Placement & Handover",
        description: "Place desks and IT crates at marked bays for quick IT team reconnection.",
      },
    ],
    whyLotus: [
      "Experience handling gated tech parks and commercial tower security protocols.",
      "Dedicated move supervisor coordinating directly with your admin/IT leads.",
      "Confidential handling of boxed files, records, and office archives.",
      "Scalable crew sizes for small studios up to multi-floor offices.",
    ],
    benefits: [
      "Minimal disruption to staff productivity and client commitments.",
      "Lower risk of damage to sensitive monitors and office electronics.",
      "Faster post-move setup through floor-plan-aligned labeling.",
      "Single invoice and transparent commercial quotation.",
    ],
    faqs: [
      {
        question: "Can you execute our office move over a weekend or overnight?",
        answer:
          "Yes. Most office relocations are scheduled Friday evening through Sunday so your team experiences little or no weekday downtime.",
      },
      {
        question: "How do you protect monitors, servers, and office electronics?",
        answer:
          "We use anti-static bubble sheets, screen guards, and compartmentalized cartons, with separate cushioning inside the truck.",
      },
      {
        question: "Do you help with building NOC and service-lift scheduling?",
        answer:
          "We provide vehicle details, crew IDs, and packing schedules in advance so your admin team can smoothly obtain building permissions.",
      },
    ],
    relatedSlugs: ["packing-unpacking", "loading-unloading", "local-shifting", "intercity-relocation"],
    seo: {
      title: "Office Relocation Services | Lotus Packers & Movers",
      description:
        "Efficient office relocation services with IT asset protection, workstation dismantling, and weekend execution by Lotus Packers & Movers.",
    },
  },
  {
    slug: "local-shifting",
    name: "Local Shifting",
    shortTitle: "Intra-City Moves",
    tagline: "Fast, same-day city relocations with right-sized trucks and skilled crew.",
    heroDescription:
      "Smooth intra-city shifting within Bangalore, Chennai, Hyderabad, Coimbatore, and surrounding neighborhoods.",
    introduction:
      "Even a move across town demands proper packing and careful stair or elevator handling. Our local shifting service pairs compact or full-size closed trucks with experienced local crews who know city traffic windows, gated-community norms, and narrow residential lanes.",
    features: [
      {
        title: "Same-Day Completion",
        description: "Most 1BHK to 3BHK intra-city moves are packed, shifted, and unloaded within a single day.",
      },
      {
        title: "Right-Sized Vehicle Fleet",
        description: "Choice of closed mini-trucks or larger containers matched to your home size and street width.",
      },
      {
        title: "Protective Wrapping Included",
        description: "Even short local trips get blanket, stretch-film, and corner protection for furniture and appliances.",
      },
      {
        title: "Apartment & Gated-Society Ready",
        description: "Careful wall/lift protection and adherence to residential society move timings.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Quick Inventory Check",
        description: "Share room count, floor details, and pickup/drop neighborhoods.",
      },
      {
        step: "02",
        title: "Morning Arrival & Packing",
        description: "Crew packs loose items and wraps furniture and appliances cleanly.",
      },
      {
        step: "03",
        title: "Direct Local Transit",
        description: "Direct point-to-point transport without unnecessary hub transfers.",
      },
      {
        step: "04",
        title: "Room Placement",
        description: "Unloading and basic placement in your new home before sign-off.",
      },
    ],
    whyLotus: [
      "Local route familiarity avoids peak congestion and society gate delays.",
      "Clean, well-maintained vehicles with weatherproof bodies.",
      "Zero hidden stair or floor surprises when declared during quoting.",
      "Flexible scheduling for weekdays, weekends, and morning slots.",
    ],
    benefits: [
      "Complete your city move without taking multiple days off work.",
      "Protect appliances and wooden furniture from scratches in lifts and stairwells.",
      "Transparent fixed local shifting packages.",
    ],
    faqs: [
      {
        question: "How long does a local 2BHK move usually take?",
        answer:
          "Typically 5 to 8 hours end-to-end depending on packing scope, floor/lift access, and intra-city distance.",
      },
      {
        question: "Do I need full packing for a short 5 km move?",
        answer:
          "We recommend at least furniture wrapping and fragile carton packing even on short trips, as most damage happens during loading, stairs, and sudden braking.",
      },
      {
        question: "What if my street is too narrow for a large truck?",
        answer:
          "We match the vehicle size to your road access or arrange shuttle loading when needed.",
      },
    ],
    relatedSlugs: ["household-shifting", "packing-unpacking", "loading-unloading", "office-relocation"],
    seo: {
      title: "Local Shifting Services | Lotus Packers & Movers",
      description:
        "Fast and affordable local shifting services for homes and flats. Same-day city moves with trained crew at Lotus Packers & Movers.",
    },
  },
  {
    slug: "domestic-relocation",
    name: "Domestic Relocation",
    shortTitle: "Pan-India Relocation",
    tagline: "Long-distance door-to-door moves across major Indian cities and states.",
    heroDescription:
      "Reliable nationwide household and corporate relocation with weatherproof containers, tracking updates, and end-to-end coordination.",
    introduction:
      "Relocating across states requires highway-grade packing, transit documentation, and dependable scheduling. Our domestic relocation service connects major metros and tier-2 cities across India with single-window accountability from origin packing to final delivery.",
    features: [
      {
        title: "Highway-Grade Multi-Layer Packing",
        description: "Extra cushioning, moisture barrier film, and reinforced cartons built for long road journeys.",
      },
      {
        title: "Dedicated & Part-Load Options",
        description: "Choose full-truck exclusivity for large homes or cost-effective shared containers for smaller loads.",
      },
      {
        title: "Documented Inventory Manifest",
        description: "Itemized consignment list and condition notes prepared at pickup.",
      },
      {
        title: "Proactive Transit Updates",
        description: "Regular status communication from dispatch through state borders to destination arrival.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Route & Volume Planning",
        description: "Estimate load volume, transit timeline, and full vs. shared carrier preference.",
      },
      {
        step: "02",
        title: "Heavy-Duty Export-Style Packing",
        description: "Multi-layer wrapping designed to withstand vibrations and weather changes.",
      },
      {
        step: "03",
        title: "Long-Haul Line Transit",
        description: "Insured, weather-sealed road transport with scheduled milestone updates.",
      },
      {
        step: "04",
        title: "Destination Delivery & Setup",
        description: "Doorstep unloading, room-wise placement, and inventory verification.",
      },
    ],
    whyLotus: [
      "Strong southern and pan-India corridor coverage from Bangalore, Chennai, Hyderabad, and Coimbatore.",
      "Moisture and dust protection for cross-climate relocations.",
      "Clear transit window expectations before dispatch.",
      "Combined household + vehicle transport coordination when needed.",
    ],
    benefits: [
      "Peace of mind across hundreds or thousands of kilometers.",
      "Budget flexibility with dedicated or consolidated container options.",
      "Coordinated arrival so your household goods and vehicle align with your travel.",
    ],
    faqs: [
      {
        question: "What is the difference between dedicated truck and part-load domestic shifting?",
        answer:
          "A dedicated truck carries only your consignment for the fastest direct delivery. Part-load shares container space with other shipments on the same corridor, lowering cost for smaller volumes.",
      },
      {
        question: "How long does domestic relocation take?",
        answer:
          "Regional city pairs typically take 1–3 days, while cross-country routes take 4–8 days depending on distance and load type.",
      },
      {
        question: "Can you store my goods briefly if my new house isn't ready?",
        answer:
          "Short-term transit holding can be arranged on request—mention your target delivery window when requesting your quote.",
      },
    ],
    relatedSlugs: ["intercity-relocation", "household-shifting", "car-transportation", "bike-transportation"],
    seo: {
      title: "Domestic Relocation Services | Lotus Packers & Movers",
      description:
        "Dependable domestic relocation services across India. Long-distance home shifting with highway-grade packing and tracking by Lotus Packers & Movers.",
    },
  },
  {
    slug: "intercity-relocation",
    name: "Intercity Relocation",
    shortTitle: "City-to-City Moves",
    tagline: "Scheduled city-to-city shifting with predictable pickup and delivery windows.",
    heroDescription:
      "Seamless intercity moves connecting Bangalore, Chennai, Hyderabad, Coimbatore, Pune, Mumbai, Delhi NCR, and beyond.",
    introduction:
      "Whether you are moving for a new job, family milestone, or business expansion, intercity relocation bridges two cities without stress. We coordinate pickup timing, highway packing, and destination unloading so you never have to juggle multiple vendors.",
    features: [
      {
        title: "Express City-Pair Corridors",
        description: "Frequent dispatches along high-demand routes like Bangalore–Chennai, Bangalore–Hyderabad, and Chennai–Coimbatore.",
      },
      {
        title: "Vibration-Damped Loading",
        description: "Smart weight distribution and tie-down straps keep furniture steady over long highways.",
      },
      {
        title: "Single-Vendor Simplicity",
        description: "Same accountable team manages origin packing and destination unloading coordination.",
      },
      {
        title: "Flexible Add-On Vehicle Moves",
        description: "Bundle your two-wheeler or car move alongside your household shift.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Quotation & Slot Booking",
        description: "Confirm origin city, destination city, volume, and preferred pickup date.",
      },
      {
        step: "02",
        title: "Protective Origin Packing",
        description: "Pack fragile, wooden, and electronic items with double-layer cushioning.",
      },
      {
        step: "03",
        title: "Intercity Highway Transit",
        description: "Direct or scheduled corridor dispatch with coordinator check-ins.",
      },
      {
        step: "04",
        title: "Doorstep Unloading",
        description: "Unload, place heavy furniture, and verify carton count at the destination.",
      },
    ],
    whyLotus: [
      "Predictable schedules on South India and metro corridors.",
      "Weatherproof closed containers protect against rain and highway dust.",
      "Transparent pricing based on volume, distance, and floor access.",
      "Dedicated support until every box is accounted for.",
    ],
    benefits: [
      "Avoid coordinating separate packers at pickup and unloaders at destination.",
      "Faster transit on popular city-to-city lanes.",
      "Lower damage risk through highway-tested wrapping standards.",
    ],
    faqs: [
      {
        question: "How quickly can items reach between Bangalore and Chennai or Hyderabad?",
        answer:
          "Dedicated trucks on South India corridors typically deliver within 24 to 48 hours from dispatch; shared loads take 2 to 4 days.",
      },
      {
        question: "Can I shift my bike or car along with my household items?",
        answer:
          "Yes, we can arrange dedicated car/bike carrier transport synchronized with your household delivery date.",
      },
      {
        question: "Is pre-move video or list survey available?",
        answer:
          "Yes, we provide an itemized estimate based on a quick item list or video walkthrough.",
      },
    ],
    relatedSlugs: ["domestic-relocation", "household-shifting", "vehicle-transportation", "packing-unpacking"],
    seo: {
      title: "Intercity Relocation Services | Lotus Packers & Movers",
      description:
        "Fast, scheduled intercity relocation between Bangalore, Chennai, Hyderabad, Coimbatore & major Indian cities. Get a free quote from Lotus Packers & Movers.",
    },
  },
  {
    slug: "vehicle-transportation",
    name: "Vehicle Transportation",
    shortTitle: "Car & Bike Transit",
    tagline: "Specialized carriers for cars, bikes, and scooters with doorstep coordination.",
    heroDescription:
      "Safe door-to-door vehicle shifting using hydraulic ramps, wheel locks, and documented condition reports.",
    introduction:
      "Driving long distances wears down your vehicle and adds travel fatigue. Our vehicle transportation service moves cars, motorcycles, and scooters safely inside specialized carriers with scratch-preventive wrapping and transparent pickup-to-drop inspection.",
    features: [
      {
        title: "Hydraulic Ramp & Wheel Locks",
        description: "Smooth roll-on/roll-off loading with secure chocks and straps to prevent movement.",
      },
      {
        title: "Pre-Dispatch Condition Report",
        description: "Joint walkaround inspection noting odometer reading, fuel level, and existing marks.",
      },
      {
        title: "Scratch & Weather Shielding",
        description: "Foam and stretch-film protection on mirrors, fairings, and vulnerable edges.",
      },
      {
        title: "Door-to-Door or Hub Flexibility",
        description: "Pickup from your residence or convenient handover at city transit points.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Vehicle Details & Quote",
        description: "Share make/model, origin, destination, and desired pickup date.",
      },
      {
        step: "02",
        title: "Inspection & Documentation",
        description: "Verify RC/insurance copies and sign the joint vehicle condition sheet.",
      },
      {
        step: "03",
        title: "Carrier Loading & Transit",
        description: "Lock vehicle into dedicated carrier slots and dispatch with updates.",
      },
      {
        step: "04",
        title: "Destination Handover",
        description: "Inspect vehicle against the pickup checklist before final delivery sign-off.",
      },
    ],
    whyLotus: [
      "Vehicles are transported on carriers rather than driven on highways.",
      "Clear document checklist (RC copy, valid insurance, ID proof).",
      "Separate specialized handling for two-wheelers and four-wheelers.",
      "Can be booked standalone or alongside a home relocation.",
    ],
    benefits: [
      "Zero added highway mileage or driver fatigue.",
      "Reduced exposure to rain, gravel, and transit scuffs.",
      "Documented accountability from pickup to delivery.",
    ],
    faqs: [
      {
        question: "What documents are required to transport a vehicle?",
        answer:
          "Copies of the vehicle Registration Certificate (RC), valid insurance policy, PUC (if applicable), and owner ID proof.",
      },
      {
        question: "Can I keep personal luggage inside the car during transport?",
        answer:
          "For safety and carrier compliance, we advise keeping the vehicle empty except for standard tools and spare wheel.",
      },
      {
        question: "How much fuel should be left in the tank?",
        answer:
          "Keep roughly 15–25% fuel (or enough for loading/unloading maneuvering) to stay within carrier safety norms.",
      },
    ],
    relatedSlugs: ["car-transportation", "bike-transportation", "intercity-relocation", "domestic-relocation"],
    seo: {
      title: "Vehicle Transportation Services | Lotus Packers & Movers",
      description:
        "Safe car and bike vehicle transportation across India with condition inspection and enclosed carriers. Request a quote from Lotus Packers & Movers.",
    },
  },
  {
    slug: "bike-transportation",
    name: "Bike Transportation",
    shortTitle: "Two-Wheeler Shifting",
    tagline: "Bubble-wrapped, cushioned two-wheeler relocation for bikes and scooters.",
    heroDescription:
      "Damage-free shifting for commuter bikes, scooters, superbikes, and EV two-wheelers with scratch-proof wrapping.",
    introduction:
      "Two-wheelers have exposed mirrors, indicators, fuel tanks, and painted panels that easily scuff if loaded carelessly. Our bike transportation service wraps every contact point in foam and corrugated sheets, empties excess fuel as required, and secures your bike upright inside the carrier.",
    features: [
      {
        title: "3-Layer Panel & Mirror Wrapping",
        description: "Foam sheet, bubble wrap, and corrugated roll protection over tank, visor, handlebars, and mudguards.",
      },
      {
        title: "Side-Mirror & Accessory Safety",
        description: "Detachable mirrors and loose accessories are packed separately and labeled for safe transit.",
      },
      {
        title: "Upright Tie-Down Securing",
        description: "Soft-strap lashing prevents tipping or metal-on-metal rubbing during highway turns.",
      },
      {
        title: "EV & Superbike Care",
        description: "Extra attention for battery-powered scooters and heavy-displacement motorcycles.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Model & Route Quote",
        description: "Tell us your bike/scooter model and pickup/drop cities.",
      },
      {
        step: "02",
        title: "Fuel Check & Full Wrapping",
        description: "Record odometer/condition and wrap the entire bike in multi-layer cushioning.",
      },
      {
        step: "03",
        title: "Secured Transit",
        description: "Transport upright in padded vehicle bays with milestone tracking.",
      },
      {
        step: "04",
        title: "Unwrap & Handover",
        description: "Remove transit wrapping, inspect condition, and hand over keys.",
      },
    ],
    whyLotus: [
      "Zero metal-to-metal contact inside the carrier.",
      "Affordable door-to-door two-wheeler shifting for students and professionals.",
      "Condition checklist signed at both pickup and delivery.",
      "Fast turnaround on major South & metro city routes.",
    ],
    benefits: [
      "Keep paintwork, indicators, and panels free of transit scratches.",
      "Convenient doorstep pickup and drop without visiting railway parcel offices.",
      "Safe handling for scooters, commuter bikes, and premium motorcycles.",
    ],
    faqs: [
      {
        question: "Do I need to drain the petrol tank completely?",
        answer:
          "Leave only minimal fuel for loading/unloading maneuvering; excess fuel is avoided for carrier fire safety.",
      },
      {
        question: "Can you transport electric scooters like Ather or Ola?",
        answer:
          "Yes, we transport electric two-wheelers with protective wrapping and careful tie-down positioning.",
      },
      {
        question: "How are mirrors and helmets handled?",
        answer:
          "Mirrors are either folded/wrapped or detached and bubble-wrapped separately. Helmets can be boxed alongside if booked.",
      },
    ],
    relatedSlugs: ["vehicle-transportation", "car-transportation", "intercity-relocation", "packing-unpacking"],
    seo: {
      title: "Bike Transportation Services | Lotus Packers & Movers",
      description:
        "Scratch-free bike and scooter transportation across India with 3-layer wrapping and doorstep delivery by Lotus Packers & Movers.",
    },
  },
  {
    slug: "car-transportation",
    name: "Car Transportation",
    shortTitle: "Car Carrier Service",
    tagline: "Enclosed car carriers with hydraulic ramps and scratch-free transit.",
    heroDescription:
      "Move hatchbacks, sedans, SUVs, and luxury cars safely between cities using specialized car carrier trailers.",
    introduction:
      "Your car deserves better than risky highway driving by unknown drivers. Lotus Packers & Movers transports four-wheelers on purpose-built hydraulic car carriers equipped with wheel chocks, weather protection, and complete condition documentation.",
    features: [
      {
        title: "Hydraulic Car Carrier Trailers",
        description: "Gentle loading angles protect low ground-clearance sedans and performance vehicles.",
      },
      {
        title: "Wheel Chocks & Nylon Straps",
        description: "Four-point wheel strapping keeps suspension relaxed and vehicle locked in place.",
      },
      {
        title: "Odometer & Scratch Inspection",
        description: "Detailed pickup form records exact mileage, body condition, and accessories.",
      },
      {
        title: "Doorstep Pickup & Delivery",
        description: "Trained drivers coordinate pickup from your home and drop near or at your destination address.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Car Model & Schedule",
        description: "Share car segment, origin, destination, and preferred pickup window.",
      },
      {
        step: "02",
        title: "Walkaround & Documentation",
        description: "Collect RC/insurance copies and complete the signed condition report.",
      },
      {
        step: "03",
        title: "Carrier Transit",
        description: "Securely loaded onto an enclosed car trailer with coordinator updates.",
      },
      {
        step: "04",
        title: "Final Inspection & Delivery",
        description: "Verify odometer and exterior condition before signing delivery receipt.",
      },
    ],
    whyLotus: [
      "Carrier-based transport keeps mileage and wear off your car.",
      "Experienced handling for low-clearance sedans and large SUVs alike.",
      "Transparent carrier schedules and proactive delivery calls.",
      "Easy bundling with household shifting.",
    ],
    benefits: [
      "Avoid multi-day highway fatigue, tolls, and fuel bills.",
      "Protection from road debris and weather during transit.",
      "Documented accountability at both ends of the move.",
    ],
    faqs: [
      {
        question: "Will my car be driven on the highway to the destination?",
        answer:
          "No. Your car is loaded onto a dedicated car carrier trailer and only driven short distances for pickup/carrier loading and final handover.",
      },
      {
        question: "How long does intercity car transport take?",
        answer:
          "Regional routes typically take 2–4 days, while cross-country routes take 5–8 days depending on carrier schedule.",
      },
      {
        question: "Can I transport an SUV or luxury sedan safely?",
        answer:
          "Yes. Hydraulic ramps and adjustable deck clearances accommodate SUVs, sedans, and hatchbacks safely.",
      },
    ],
    relatedSlugs: ["vehicle-transportation", "bike-transportation", "domestic-relocation", "intercity-relocation"],
    seo: {
      title: "Car Transportation Services | Lotus Packers & Movers",
      description:
        "Safe car carrier transportation for hatchbacks, sedans, and SUVs across India. Hydraulic loading and full inspection by Lotus Packers & Movers.",
    },
  },
  {
    slug: "packing-unpacking",
    name: "Packing & Unpacking",
    shortTitle: "Professional Packing",
    tagline: "Quality cartons, bubble wrap, crating, and organized post-move unpacking.",
    heroDescription:
      "Hire expert packers with industry-grade materials—whether you need full-home packing or fragile-only protection.",
    introduction:
      "Ninety percent of moving safety depends on how items are packed. Whether you are using our full relocation service or only need expert packing and unpacking crew with supplies, we bring high-density cartons, bubble rolls, corrugated sheets, and systematic labeling.",
    features: [
      {
        title: "Right Material for Every Item",
        description: "5-ply cartons for heavy books/kitchenware, foam & bubble wrap for crockery, and stretch film for upholstery.",
      },
      {
        title: "Custom Fragile Protection",
        description: "Dedicated padding for chandeliers, glass dining tops, artwork, and home electronics.",
      },
      {
        title: "Clear Inventory Labeling",
        description: "Every box marked with room name, contents summary, and 'Fragile / This Side Up' icons.",
      },
      {
        title: "Unpacking & Debris Removal",
        description: "Optional unpacking at destination with flattening and clearing of used cartons and wraps.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Material Estimation",
        description: "Determine carton count, wrap rolls, and fragile crating needs.",
      },
      {
        step: "02",
        title: "Room-Wise Packing",
        description: "Pack non-essentials first, followed by kitchenware, wardrobes, and electronics.",
      },
      {
        step: "03",
        title: "Seal & Label",
        description: "Double-tape box seams and attach clear room and priority labels.",
      },
      {
        step: "04",
        title: "Post-Move Unpacking",
        description: "Unbox items carefully onto shelves/tables and tidy away wrapping waste.",
      },
    ],
    whyLotus: [
      "Saves days of exhausting DIY box hunting and wrapping.",
      "Consistent quality tapes and 5-ply boxes that won't collapse when stacked.",
      "Available standalone or combined with transport.",
      "Neat, respectful crew inside your home.",
    ],
    benefits: [
      "Dramatically lower breakage rates for crockery and electronics.",
      "Faster loading and unloading because boxes are uniform and stackable.",
      "Walk into an organized home without living out of boxes for weeks.",
    ],
    faqs: [
      {
        question: "Can I book packing-only services if I already arranged my own transport?",
        answer:
          "Yes! We offer standalone professional packing (with materials and crew) as well as destination unpacking.",
      },
      {
        question: "What packing materials do you use for kitchen glassware?",
        answer:
          "Each glass/plate is individually wrapped in tissue/foam or bubble sheets, placed vertically with dividers inside sturdy double-wall cartons.",
      },
      {
        question: "Do you pack clothes on hangers?",
        answer:
          "On request, we can pack folded garments in clean lined cartons or wardrobe-style boxes to keep formal wear wrinkle-free.",
      },
    ],
    relatedSlugs: ["household-shifting", "loading-unloading", "office-relocation", "local-shifting"],
    seo: {
      title: "Packing & Unpacking Services | Lotus Packers & Movers",
      description:
        "Professional packing and unpacking services with 5-ply cartons, bubble wrap, and fragile cushioning from Lotus Packers & Movers.",
    },
  },
  {
    slug: "loading-unloading",
    name: "Loading & Unloading",
    shortTitle: "Skilled Move Crew",
    tagline: "Trained moving labor with trolleys, ramps, and zero-damage handling.",
    heroDescription:
      "Safe lifting, stair maneuvering, balanced truck stacking, and careful unloading by trained moving specialists.",
    introduction:
      "Heavy refrigerators, solid-wood beds, and glass cabinets are most vulnerable during lifting, stair turns, and truck stacking. Our loading and unloading crew uses proper lifting posture, moving straps, dollies, and balanced load distribution to protect both your goods and your walls.",
    features: [
      {
        title: "Trained Heavy-Lifting Crew",
        description: "Experienced handlers for washing machines, double-door fridges, pianos/exercisers, and solid furniture.",
      },
      {
        title: "Trolleys, Sliders & Ramps",
        description: "Proper equipment reduces dragging on tile/wood floors and eases long corridor carries.",
      },
      {
        title: "Balanced Truck Stacking",
        description: "Heavy items at base, fragile cartons top-stacked and strapped to prevent shifting in transit.",
      },
      {
        title: "Wall & Elevator Protection",
        description: "Careful corner navigation to avoid scuffs on freshly painted walls or apartment lifts.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Access & Heavy-Item Check",
        description: "Note floor level, lift dimensions, and oversized items before crew dispatch.",
      },
      {
        step: "02",
        title: "Safe Carry & Loading",
        description: "Move items systematically from rooms to truck with balanced stacking.",
      },
      {
        step: "03",
        title: "Tie-Down Securing",
        description: "Lock load layers inside the truck using ropes and straps.",
      },
      {
        step: "04",
        title: "Controlled Unloading",
        description: "Carry each item to its designated room and position heavy appliances.",
      },
    ],
    whyLotus: [
      "Eliminates personal back injury risks from lifting heavy appliances.",
      "Reduces doorway, staircase, and elevator damage.",
      "Available as part of full moves or standalone labor support.",
      "Punctual crew coordinated around building access hours.",
    ],
    benefits: [
      "Protects floors, walls, and furniture edges during tight turns.",
      "Maximizes truck space safely without crushing lower cartons.",
      "Faster move-day turnaround with coordinated team lifting.",
    ],
    faqs: [
      {
        question: "Can I hire your team just for loading or unloading a truck I booked?",
        answer:
          "Yes, standalone loading and/or unloading crew support is available across our primary service cities.",
      },
      {
        question: "Do you handle multi-floor buildings without a lift?",
        answer:
          "Yes. Please mention the floor number during enquiry so we assign an appropriately sized crew.",
      },
      {
        question: "How do you avoid scratching wooden or marble floors?",
        answer:
          "Our crew lifts rather than drags furniture, and uses moving blankets and wheeled dollies along hallways.",
      },
    ],
    relatedSlugs: ["packing-unpacking", "local-shifting", "household-shifting", "office-relocation"],
    seo: {
      title: "Loading & Unloading Services | Lotus Packers & Movers",
      description:
        "Trained loading and unloading crew for safe appliance lifting, balanced truck stacking, and scratch-free handling at Lotus Packers & Movers.",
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
