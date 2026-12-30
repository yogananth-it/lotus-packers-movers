export const siteConfig = {
  brandName: "Lotus Packers & Movers",
  shortName: "Lotus Movers",
  tagline: "Safe, Reliable & Hassle-Free Relocations",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://lotus-packers-movers.vercel.app",
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+919150198550",
  phoneDisplay: process.env.NEXT_PUBLIC_BUSINESS_PHONE_DISPLAY || "+91 91501 98550",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "919150198550",
  whatsappDefaultMessage:
    "Hello Lotus Packers & Movers, I would like to request a free moving quote.",
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL || "sunderm817@gmail.com",
  googleMapsUrl: "https://maps.app.goo.gl/trNs8u6pCwc9uYnG7?g_st=ic",
  instagramUrl: "https://www.instagram.com/lotuspackersand?evlk=MXN3b3A5aThuNTV5bQ==",
  address: (
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
    "Ponnan Nagar, East Tambaram, Irumbuliyur, Chennai, Tambaram, Tamil Nadu 600059"
  ).replace(/^W4[37][37]\+9C7,\s*Old GST Rd,\s*/i, ""),
  shortAddress: "Chennai, Tambaram, Tamil Nadu 600059",
  hours: "Open 24 Hours (Mon–Sun)",
  businessHours: "Open 24 Hours (Mon–Sun)",
  isContactPlaceholder: false,
  navigation: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Locations", href: "/locations" },
    { label: "FAQ", href: "/faq" },
    { label: "Contact Us", href: "/contact" },
  ] as const,
} as const;

export function getTelHref(phone: string = siteConfig.phone): string {
  return `tel:${phone.replace(/[^+\d]/g, "")}`;
}

export function getWhatsAppHref(customMessage?: string): string {
  const num = siteConfig.whatsappNumber.replace(/\D/g, "");
  const msg = encodeURIComponent(customMessage || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${num}?text=${msg}`;
}
