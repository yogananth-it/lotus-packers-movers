import {
  Box,
  Building2,
  Car,
  Home,
  MapPin,
  Route,
  Truck,
} from "lucide-react";

export function ServiceIcon({ slug, className = "h-5 w-5" }: { slug: string; className?: string }) {
  switch (slug) {
    case "household-shifting":
      return <Home className={className} aria-hidden="true" />;
    case "office-relocation":
      return <Building2 className={className} aria-hidden="true" />;
    case "local-shifting":
      return <MapPin className={className} aria-hidden="true" />;
    case "intercity-relocation":
      return <Route className={className} aria-hidden="true" />;
    case "vehicle-transportation":
      return <Car className={className} aria-hidden="true" />;
    case "packing-unpacking":
      return <Box className={className} aria-hidden="true" />;
    default:
      return <Truck className={className} aria-hidden="true" />;
  }
}
