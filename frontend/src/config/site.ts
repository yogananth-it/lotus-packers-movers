export interface SampleReview {
  id: string;
  customerName: string;
  route: string;
  service: string;
  quote: string;
  isSample: true;
}

export const siteConfig = {
  brandName: "Lotus Packers & Movers",
  shortName: "Lotus Movers",
  tagline: "Safe, Reliable & Hassle-Free Relocations",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://lotus-packers-movers.vercel.app",
  // PLACEHOLDER CONTACT DETAILS â€” replace via env or directly in siteConfig before launch
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+918056551508",
  phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY || "+91 80565 51508",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "918056551508",
  whatsappDefaultMessage:
    "Hello Lotus Packers & Movers, I would like to request a free moving quote.",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "yogananth_intern@nammamovers.in",
  address:
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
    "Plot 12, Sample Logistics Hub, Example Road, Bengaluru, Karnataka 560001 (Placeholder Address)",
  businessHours: "Mon â€“ Sun: 8:00 AM â€“ 9:00 PM",
  isContactPlaceholder: false,
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Locations", href: "/locations" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
  ] as const,
  // SAMPLE CONTENT ONLY â€” clearly labeled in the UI until replaced with verified customer reviews
  sampleReviews: [
    {
      id: "sample-1",
      customerName: "Sample Customer A",
      route: "Bangalore to Chennai",
      service: "Household Shifting",
      quote:
        "Placeholder review: The packing crew arrived on schedule, used multi-layer wrapping for fragile kitchenware and furniture, and delivered everything safely.",
      isSample: true,
    },
    {
      id: "sample-2",
      customerName: "Sample Customer B",
      route: "Local Move in Hyderabad",
      service: "Office Relocation",
      quote:
        "Placeholder review: Workstations, IT peripherals, and archive boxes were labeled systematically by department, making Monday setup smooth.",
      isSample: true,
    },
    {
      id: "sample-3",
      customerName: "Sample Customer C",
      route: "Coimbatore to Bangalore",
      service: "Car Transportation",
      quote:
        "Placeholder review: Clear pre-pickup inspection checklist, enclosed carrier loading, and timely coordination from pickup to doorstep drop.",
      isSample: true,
    },
  ] satisfies SampleReview[],
} as const;

export function getTelHref(phone: string = siteConfig.phone): string {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

export function getWhatsAppHref(customMessage?: string): string {
  const num = siteConfig.whatsappNumber.replace(/\D/g, "");
  const msg = encodeURIComponent(customMessage || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${num}?text=${msg}`;
}

