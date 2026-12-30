export interface LocationItem {
  slug: string;
  city: string;
  state: string;
  heroSubtitle: string;
  overviewParagraphs: string[];
  areasCovered: string[];
  popularRoutes: { to: string; typicalTransit: string; note: string }[];
  localConsiderations: { title: string; description: string }[];
  process: { step: string; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  seo: {
    title: string;
    description: string;
  };
}

/**
 * Data-driven locations registry.
 * Adding a new approved location here automatically generates:
 * - /locations/<slug> landing page
 * - XML sitemap entry
 * - Internal links from /locations and homepage
 */
export const locations: LocationItem[] = [
  {
    slug: "bangalore",
    city: "Bangalore",
    state: "Karnataka",
    heroSubtitle:
      "Trusted home shifting, office relocation, and vehicle transport across Bengaluru apartments, IT corridors, and pan-India routes.",
    overviewParagraphs: [
      "Relocating within or out of Bangalore comes with distinct local challenges—from gated high-rise society move timings in Whitefield and Electronic City to narrow residential lanes in Indiranagar, Malleswaram, and Jayanagar. Lotus Packers & Movers assigns trained local crews familiar with Bengaluru apartment association rules, service-lift booking slots, and Outer Ring Road traffic windows.",
      "Whether you are shifting a 2BHK locally across Bengaluru or planning an intercity relocation from Bangalore to Chennai, Hyderabad, Pune, Mumbai, or Delhi NCR, we provide moisture-resistant multi-layer packing and dependable door-to-door delivery.",
    ],
    areasCovered: [
      "Whitefield & ITPL",
      "Indiranagar & Domlur",
      "Koramangala & HSR Layout",
      "Electronic City Phase 1 & 2",
      "Marathahalli & Bellandur",
      "Yelahanka & Hebbal",
      "Jayanagar & JP Nagar",
      "Banashankari & Rajajinagar",
      "Malleswaram & Yeshwanthpur",
      "Sarjapur Road & Varthur",
      "BTM Layout & Bannerghatta Road",
      "KR Puram & Hennur",
    ],
    popularRoutes: [
      { to: "Bangalore to Chennai", typicalTransit: "1–2 Days", note: "Daily express & part-load dispatches" },
      { to: "Bangalore to Hyderabad", typicalTransit: "1–2 Days", note: "Direct NH-44 corridor service" },
      { to: "Bangalore to Coimbatore", typicalTransit: "1–2 Days", note: "Ideal for homes & bikes" },
      { to: "Bangalore to Pune / Mumbai", typicalTransit: "2–4 Days", note: "Weatherproof containers" },
    ],
    localConsiderations: [
      {
        title: "Gated Society & Tech-Park Compliance",
        description:
          "Early arrival aligned with 9 AM–6 PM society move windows, plus truck & crew details shared in advance for gate passes.",
      },
      {
        title: "Right-Sized Fleet for Narrow Lanes",
        description:
          "Closed mini-trucks for inner BTM/Indiranagar lanes and full containers for highway intercity moves.",
      },
      {
        title: "Rain & Humidity Shielding",
        description:
          "Stretch-film and waterproof outer wrapping to guard furniture and electronics during Bengaluru showers.",
      },
      {
        title: "Bundled Car & Bike Shifting",
        description:
          "Coordinate two-wheeler or car carrier pickup from your apartment basement alongside household shifting.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Share Bangalore Pickup & Drop",
        description: "Tell us your locality, floor/lift availability, and target move date.",
      },
      {
        step: "02",
        title: "Transparent Itemized Quote",
        description: "Receive a clear estimate covering packing materials, crew, and transport.",
      },
      {
        step: "03",
        title: "On-Time Packing & Loading",
        description: "Crew arrives at your society slot with multi-layer wrapping and cartons.",
      },
      {
        step: "04",
        title: "Safe Delivery & Placement",
        description: "Unloading inside Bangalore or timely highway dispatch to your destination city.",
      },
    ],
    faqs: [
      {
        question: "Do Bangalore gated societies require prior permission before moving?",
        answer:
          "Yes, most apartments in Whitefield, Sarjapur, and Electronic City require a Move-In/Move-Out NOC and service-lift booking. We share vehicle numbers and crew details beforehand to simplify approval.",
      },
      {
        question: "How much advance notice is needed for weekend shifting in Bangalore?",
        answer:
          "We recommend booking 4 to 6 days ahead for weekends and month-end dates when local slots fill fastest.",
      },
      {
        question: "Can you shift my bike or car from Bangalore to another metro?",
        answer:
          "Yes, we run regular car and bike carrier departures from Bangalore to Chennai, Hyderabad, Pune, Mumbai, and Delhi NCR.",
      },
    ],
    seo: {
      title: "Packers and Movers in Bangalore | Lotus Packers & Movers",
      description:
        "Looking for reliable packers and movers in Bangalore? Explore household, office and relocation services with Lotus Packers & Movers.",
    },
  },
  {
    slug: "chennai",
    city: "Chennai",
    state: "Tamil Nadu",
    heroSubtitle:
      "Dependable household, IT office, and vehicle relocation across Chennai neighborhoods, OMR corridors, and interstate routes.",
    overviewParagraphs: [
      "From coastal humidity along ECR and Thiruvanmiyur to busy residential hubs like Anna Nagar, Adyar, Velachery, and T. Nagar, moving in Chennai requires moisture-conscious packing and careful scheduling. Lotus Packers & Movers protects wooden furniture, electronics, and metal appliances against coastal dampness while ensuring punctual loading.",
      "Our Chennai operations support both intra-city moves across Greater Chennai and frequent intercity routes to Bangalore, Coimbatore, Madurai, Trichy, Hyderabad, and Pune.",
    ],
    areasCovered: [
      "Anna Nagar & Mogappair",
      "Adyar, Besant Nagar & Thiruvanmiyur",
      "Velachery & Pallikaranai",
      "OMR (Thoraipakkam, Sholinganallur, Siruseri)",
      "T. Nagar, Nungambakkam & Alwarpet",
      "Porur & Valasaravakkam",
      "Tambaram & Chromepet",
      "Guindy & Ekkatuthangal",
      "Ambattur & Avadi",
      "Mylapore & Mandaveli",
      "ECR (Neelankarai & Injambakkam)",
      "Perungudi & Taramani",
    ],
    popularRoutes: [
      { to: "Chennai to Bangalore", typicalTransit: "1–2 Days", note: "Fast overnight & 48-hr corridor" },
      { to: "Chennai to Coimbatore", typicalTransit: "1–2 Days", note: "Frequent home & bike moves" },
      { to: "Chennai to Hyderabad", typicalTransit: "2–3 Days", note: "Dedicated & shared carriers" },
      { to: "Chennai to Pune / Mumbai", typicalTransit: "3–5 Days", note: "Closed container transit" },
    ],
    localConsiderations: [
      {
        title: "Coastal Moisture & Rain Protection",
        description:
          "Double-layered stretch wrap and sealed cartons protect mattresses, electronics, and wooden pieces from humidity.",
      },
      {
        title: "OMR & IT Corridor Expertise",
        description:
          "Smooth apartment and commercial tower moves along OMR, Guindy, and Taramani.",
      },
      {
        title: "Heat-Safe Appliance Handling",
        description:
          "Careful padding and upright strapping for refrigerators, ACs (post-uninstallation), and washing machines.",
      },
      {
        title: "Express Chennai–Bangalore Lane",
        description:
          "High-frequency departures ideal for IT professionals relocating between Chennai and Bengaluru.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Request Chennai Estimate",
        description: "Submit your Chennai pickup area, destination, and moving date.",
      },
      {
        step: "02",
        title: "Survey & Fixed Quote",
        description: "Confirm inventory and get an upfront plan with no hidden extras.",
      },
      {
        step: "03",
        title: "Moisture-Safe Packing",
        description: "Crew packs household or office assets with reinforced wrapping.",
      },
      {
        step: "04",
        title: "Delivery & Unpacking",
        description: "Timely arrival in Chennai or destination city with room-wise unloading.",
      },
    ],
    faqs: [
      {
        question: "Do you cover suburbs like Tambaram, Siruseri, and Ambattur?",
        answer:
          "Yes, we serve all Greater Chennai neighborhoods including OMR up to Kelambakkam/Siruseri, Tambaram, Porur, and Ambattur.",
      },
      {
        question: "How do you protect wooden furniture from Chennai humidity or rain?",
        answer:
          "We wrap furniture in corrugated rolls followed by tight stretch film and transport inside closed-body weatherproof vehicles.",
      },
      {
        question: "How long does shifting from Chennai to Bangalore take?",
        answer:
          "Dedicated trucks usually deliver within 24–36 hours; consolidated part-loads take 2–3 days.",
      },
    ],
    seo: {
      title: "Packers and Movers in Chennai | Lotus Packers & Movers",
      description:
        "Looking for reliable packers and movers in Chennai? Explore household, office and relocation services with Lotus Packers & Movers.",
    },
  },
  {
    slug: "hyderabad",
    city: "Hyderabad",
    state: "Telangana",
    heroSubtitle:
      "Organized home shifting, corporate office moves, and vehicle carriers across HITEC City, Gachibowli, Secunderabad, and pan-India lanes.",
    overviewParagraphs: [
      "Hyderabad's rapid residential and IT growth across Gachibowli, Kondapur, Madhapur, and Kokapet means high-rise relocations and tight corporate deadlines are everyday realities. Lotus Packers & Movers delivers structured packing crews, anti-static IT protection, and smooth coordination with gated-community management.",
      "From quick intra-city shifts across Hyderabad and Secunderabad to long-distance relocations to Bangalore, Pune, Mumbai, Chennai, and Delhi NCR, every consignment is inventoried and monitored until handover.",
    ],
    areasCovered: [
      "HITEC City & Madhapur",
      "Gachibowli & Financial District",
      "Kondapur & Miyapur",
      "Banjara Hills & Jubilee Hills",
      "Kukatpally (KPHB) & Nizampet",
      "Kokapet & Narsingi",
      "Begumpet & Somajiguda",
      "Secunderabad & Sainikpuri",
      "Manikonda & Shaikpet",
      "LB Nagar & Uppal",
      "Ameerpet & SR Nagar",
      "Kompally & Bowenpally",
    ],
    popularRoutes: [
      { to: "Hyderabad to Bangalore", typicalTransit: "1–2 Days", note: "Fast overnight highway route" },
      { to: "Hyderabad to Pune / Mumbai", typicalTransit: "2–3 Days", note: "Frequent west-corridor trucks" },
      { to: "Hyderabad to Chennai", typicalTransit: "2–3 Days", note: "Reliable door-to-door transit" },
      { to: "Hyderabad to Delhi NCR", typicalTransit: "4–6 Days", note: "Long-haul insured carriers" },
    ],
    localConsiderations: [
      {
        title: "High-Rise & Gated Villa Communities",
        description:
          "Familiar with Financial District, Kokapet, and Kondapur tower elevator padding and security checks.",
      },
      {
        title: "IT & Office Shift Precision",
        description:
          "Anti-static packing for monitors and workstations across HITEC City and Madhapur tech hubs.",
      },
      {
        title: "Dual-City Coverage (Hyd + Secunderabad)",
        description:
          "No extra confusion across twin-city routes from Sainikpuri to Narsingi.",
      },
      {
        title: "Combined Household + Car/Bike Moves",
        description:
          "One coordinator handles both your home boxes and vehicle carrier dispatch.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Share Hyderabad Move Details",
        description: "Provide pickup/drop localities, home or office size, and move date.",
      },
      {
        step: "02",
        title: "Clear Quotation",
        description: "Lock in packing scope, vehicle size, and schedule upfront.",
      },
      {
        step: "03",
        title: "Protected Packing & Loading",
        description: "Multi-layer wrapping and balanced stacking inside closed trucks.",
      },
      {
        step: "04",
        title: "Doorstep Unloading",
        description: "Room placement and checklist verification upon arrival.",
      },
    ],
    faqs: [
      {
        question: "Do you serve both Hyderabad and Secunderabad areas?",
        answer:
          "Yes, our local crews operate across all zones including Gachibowli, Kukatpally, Jubilee Hills, Secunderabad, Sainikpuri, and Uppal.",
      },
      {
        question: "Can you shift a 3BHK from Hyderabad to Bangalore over a weekend?",
        answer:
          "Yes. Packing on Saturday morning and dispatching Saturday afternoon allows Sunday/Monday delivery on dedicated vehicles.",
      },
      {
        question: "Do you provide cartons in advance if we want to pack personal items ourselves?",
        answer:
          "Yes, advance carton drop-off can be arranged once your booking is confirmed.",
      },
    ],
    seo: {
      title: "Packers and Movers in Hyderabad | Lotus Packers & Movers",
      description:
        "Looking for reliable packers and movers in Hyderabad? Explore household, office and relocation services with Lotus Packers & Movers.",
    },
  },
  {
    slug: "coimbatore",
    city: "Coimbatore",
    state: "Tamil Nadu",
    heroSubtitle:
      "Careful, transparent packing and moving services across Coimbatore neighborhoods, industrial estates, and South India corridors.",
    overviewParagraphs: [
      "Coimbatore blends peaceful residential layouts like RS Puram, Race Course, and Saibaba Colony with thriving IT and industrial hubs along Avinashi Road, Peelamedu, and Saravanampatti. Lotus Packers & Movers delivers punctual, polite crews who pack every item with attention to detail—whether it's an independent villa shift or a compact studio move.",
      "We also offer dependable intercity connections from Coimbatore to Bangalore, Chennai, Kochi, Hyderabad, and Pune for families, students, and businesses.",
    ],
    areasCovered: [
      "RS Puram & Race Course",
      "Peelamedu & Avinashi Road",
      "Saravanampatti & Kalapatti",
      "Saibaba Colony & Vadavalli",
      "Gandhipuram & Town Hall",
      "Singanallur & Ondipudur",
      "Thudiyalur & Kavundampalayam",
      "Kuniyamuthur & Sundarapuram",
      "Kovaipudur & Perur",
      "Neelambur & Chinniyampalayam",
    ],
    popularRoutes: [
      { to: "Coimbatore to Bangalore", typicalTransit: "1–2 Days", note: "High-frequency overnight corridor" },
      { to: "Coimbatore to Chennai", typicalTransit: "1–2 Days", note: "Direct closed-container moves" },
      { to: "Coimbatore to Hyderabad", typicalTransit: "2–3 Days", note: "Reliable interstate dispatch" },
      { to: "Coimbatore to Kochi / Kerala", typicalTransit: "1 Day", note: "Same-day / next-day regional transit" },
    ],
    localConsiderations: [
      {
        title: "Villa & Independent Home Care",
        description:
          "Extra floor and doorway protection for heavy wooden furniture common in Coimbatore homes.",
      },
      {
        title: "Student & IT Professional Packages",
        description:
          "Cost-effective bike transport and compact 1BHK moves around Peelamedu and Saravanampatti.",
      },
      {
        title: "Clean, Punctual Crew Standards",
        description:
          "Polite, uniformed handlers respecting family spaces and neighborhood parking etiquette.",
      },
      {
        title: "Strong Bangalore & Chennai Links",
        description:
          "Regular scheduled departures connecting Coimbatore with major southern employment hubs.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Quick Move Enquiry",
        description: "Share your Coimbatore locality, destination, and item summary.",
      },
      {
        step: "02",
        title: "Upfront Moving Estimate",
        description: "Transparent breakdown for packing, transport, and unloading.",
      },
      {
        step: "03",
        title: "Careful Packing & Dispatch",
        description: "Cushioned wrapping for furniture, appliances, and fragile goods.",
      },
      {
        step: "04",
        title: "Timely Handover",
        description: "Smooth unloading and room placement at your new address.",
      },
    ],
    faqs: [
      {
        question: "Do you handle moves to nearby towns around Coimbatore like Pollachi or Tiruppur?",
        answer:
          "Yes, we cover Coimbatore city as well as nearby industrial and residential corridors including Tiruppur, Pollachi, and Mettupalayam.",
      },
      {
        question: "Can students in Peelamedu or Saravanampatti book bike-only shifting?",
        answer:
          "Yes! Standalone two-wheeler shifting with 3-layer wrapping is one of our most requested services in Coimbatore.",
      },
      {
        question: "How fast is a move from Coimbatore to Bangalore or Chennai?",
        answer:
          "Dedicated trucks typically deliver within 24 hours to Bangalore and 24–36 hours to Chennai.",
      },
    ],
    seo: {
      title: "Packers and Movers in Coimbatore | Lotus Packers & Movers",
      description:
        "Looking for reliable packers and movers in Coimbatore? Explore household, office and relocation services with Lotus Packers & Movers.",
    },
  },
  {
    slug: "trichy",
    city: "Trichy",
    state: "Tamil Nadu",
    heroSubtitle:
      "Reliable home shifting, office moving, and vehicle transport across Tiruchirappalli neighborhoods, educational campuses, and Tamil Nadu & pan-India highways.",
    overviewParagraphs: [
      "Tiruchirappalli (Trichy) is one of Tamil Nadu's fastest-growing residential, educational, and industrial centers—from established localities like Thillai Nagar, Cantonment, and Woraiyur to major hubs around Srirangam, BHEL Township, and Thuvakudi. Lotus Packers & Movers provides trained crews who pack household items, appliances, and two-wheelers cleanly without rush.",
      "Whether you are moving locally within Trichy or planning an intercity move from Trichy to Chennai, Bangalore, Coimbatore, Madurai, or Hyderabad, we deliver transparent estimates, multi-layer cushioning, and punctual door-to-door service.",
    ],
    areasCovered: [
      "Thillai Nagar & Tennur",
      "Srirangam & Thiruvanaikoil",
      "Cantonment & Junction",
      "Woraiyur & Puthur",
      "KK Nagar & Sundar Nagar",
      "Anna Nagar & Airport Road",
      "Thuvakudi & BHEL Township",
      "Golden Rock (Ponmalai)",
      "Crawford & Edamalaipatti Pudur",
      "Karumandapam & Mannarpuram",
    ],
    popularRoutes: [
      { to: "Trichy to Chennai", typicalTransit: "1 Day", note: "Overnight & next-day NH-38 service" },
      { to: "Trichy to Bangalore", typicalTransit: "1–2 Days", note: "Dedicated & shared container dispatches" },
      { to: "Trichy to Coimbatore", typicalTransit: "1 Day", note: "Direct same-day / next-day corridor" },
      { to: "Trichy to Hyderabad", typicalTransit: "2–3 Days", note: "Insured interstate relocation" },
    ],
    localConsiderations: [
      {
        title: "Heritage & Narrow-Street Maneuvering",
        description:
          "Compact closed pickup vehicles suited for Srirangam, Woraiyur, and older residential lanes alongside full highway trucks.",
      },
      {
        title: "Campus & BHEL Staff Relocations",
        description:
          "Smooth shifting packages for NIT Trichy, BHEL, railway, and banking transfer schedules.",
      },
      {
        title: "Moisture & Dust-Proof Wrapping",
        description:
          "Corrugated sheets and stretch film keep wooden furniture and electronics clean across long NH transit.",
      },
      {
        title: "Direct Chennai & Bangalore Connections",
        description:
          "Scheduled trips linking central Tamil Nadu homes and two-wheelers to major metro corridors.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Share Trichy Route Details",
        description: "Confirm your Trichy pickup locality, drop city, home size, and target date.",
      },
      {
        step: "02",
        title: "Written Fixed Estimate",
        description: "Get a clear, itemized quote covering packing materials, loading, and transit.",
      },
      {
        step: "03",
        title: "Careful Home Packing",
        description: "Crew arrives with cartons and wraps to pack furniture, kitchenware, and appliances.",
      },
      {
        step: "04",
        title: "Doorstep Delivery",
        description: "Safe unloading and placement at your destination address.",
      },
    ],
    faqs: [
      {
        question: "Do you handle local shifting across Srirangam, Thillai Nagar, and Thuvakudi?",
        answer:
          "Yes, our crews cover all major residential and institutional areas across Trichy including Srirangam, Thillai Nagar, Cantonment, KK Nagar, and Thuvakudi.",
      },
      {
        question: "How long does shifting from Trichy to Chennai or Bangalore take?",
        answer:
          "Trichy to Chennai dedicated moves typically arrive the next day; Trichy to Bangalore takes 1 to 2 days depending on dedicated vs. shared carrier choice.",
      },
      {
        question: "Can I ship only my bike or household cartons from Trichy?",
        answer:
          "Yes, we support both full home shifting and standalone two-wheeler or part-load carton transfers from Trichy.",
      },
    ],
    seo: {
      title: "Packers and Movers in Trichy | Lotus Packers & Movers",
      description:
        "Looking for reliable packers and movers in Trichy? Explore household, office, and vehicle relocation services across Tamil Nadu and India with Lotus Packers & Movers.",
    },
  },
  {
    slug: "andhra-pradesh",
    city: "Andhra Pradesh",
    state: "Andhra Pradesh",
    heroSubtitle:
      "Seamless house shifting, office relocation, and vehicle transport across Visakhapatnam, Vijayawada, Guntur, Tirupati, Nellore, and interstate corridors.",
    overviewParagraphs: [
      "Relocating across Andhra Pradesh spans bustling coastal cities like Visakhapatnam and Kakinada, commercial and capital corridors in Vijayawada–Amaravati and Guntur, and major residential and institutional hubs in Tirupati, Nellore, and Rajahmundry. Lotus Packers & Movers coordinates trained packing crews and weatherproof closed trucks across every key city in the state.",
      "Whether you are planning an intra-state move within Andhra Pradesh or shifting between AP cities and Chennai, Hyderabad, or Bangalore, our team ensures multi-layer packing, clear transit updates, and complete door-to-door delivery.",
    ],
    areasCovered: [
      "Visakhapatnam (Vizag)",
      "Vijayawada & Amaravati",
      "Guntur & Mangalagiri",
      "Tirupati & Chittoor",
      "Nellore & Gudur",
      "Rajahmundry & Kakinada",
      "Kurnool & Anantapur",
      "Kadapa & Ongole",
      "Eluru & Bhimavaram",
      "Vizianagaram & Srikakulam",
    ],
    popularRoutes: [
      { to: "Andhra Pradesh to Hyderabad", typicalTransit: "1–2 Days", note: "Daily highway corridor from Vijayawada, Guntur & Vizag" },
      { to: "Andhra Pradesh to Chennai", typicalTransit: "1–2 Days", note: "Fast NH-16 link from Tirupati, Nellore & Vijayawada" },
      { to: "Andhra Pradesh to Bangalore", typicalTransit: "1–2 Days", note: "Regular services from Tirupati, Anantapur & Vijayawada" },
      { to: "Visakhapatnam to Vijayawada", typicalTransit: "1 Day", note: "Direct intra-state coastal transport" },
    ],
    localConsiderations: [
      {
        title: "Coastal Humidity & Monsoon Shielding",
        description:
          "Extra stretch-film sealing and moisture barriers for Visakhapatnam, Kakinada, and coastal AP moves.",
      },
      {
        title: "Multi-City Highway Coverage",
        description:
          "Connected NH-16 and Rayalaseema transit routes covering Vizag, Vijayawada, Guntur, Nellore, and Tirupati.",
      },
      {
        title: "Household + Vehicle Bundling",
        description:
          "Coordinate family car or two-wheeler shifting seamlessly alongside your household goods.",
      },
      {
        title: "Scheduled Interstate Timelines",
        description:
          "Dedicated trucks and consolidated containers matched cleanly to your joining or handover date.",
      },
    ],
    process: [
      {
        step: "01",
        title: "Select Pickup & Drop City",
        description: "Share your city in Andhra Pradesh, destination, home size, and moving date.",
      },
      {
        step: "02",
        title: "Customized Moving Plan",
        description: "Receive a clear itemized estimate for full packing, loading, and carrier transit.",
      },
      {
        step: "03",
        title: "Protected Packing & Dispatch",
        description: "Furniture, appliances, and fragile cartons are wrapped and sealed inside closed vehicles.",
      },
      {
        step: "04",
        title: "Door-to-Door Unloading",
        description: "Timely delivery and placement in your new home or office.",
      },
    ],
    faqs: [
      {
        question: "Which cities in Andhra Pradesh do Lotus Packers & Movers cover?",
        answer:
          "We serve major cities across Andhra Pradesh including Visakhapatnam, Vijayawada, Guntur, Tirupati, Nellore, Rajahmundry, Kakinada, Kurnool, and Anantapur.",
      },
      {
        question: "How long does moving between Andhra Pradesh and Chennai, Hyderabad, or Bangalore take?",
        answer:
          "Most moves from Tirupati, Nellore, or Vijayawada to Chennai, Hyderabad, or Bangalore take 1 to 2 days, while longer corridors such as Visakhapatnam take 2 to 3 days.",
      },
      {
        question: "Can you shift both household items and a car or bike together?",
        answer:
          "Yes, we arrange combined household shifting and protected car/two-wheeler carrier dispatch anywhere across Andhra Pradesh and neighboring states.",
      },
    ],
    seo: {
      title: "Packers and Movers in Andhra Pradesh | Lotus Packers & Movers",
      description:
        "Looking for reliable packers and movers in Andhra Pradesh? Serving Visakhapatnam, Vijayawada, Guntur, Tirupati, Nellore & more with Lotus Packers & Movers.",
    },
  },
];

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return locations.find((l) => l.slug === slug);
}
