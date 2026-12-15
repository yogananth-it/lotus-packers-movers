import {
  Bike,
  Box,
  Building2,
  Car,
  Home,
  MapPin,
  PackageCheck,
  Route,
  Truck,
  Wrench,
} from "lucide-react";

export function ServiceIcon({ slug, className = "h-5 w-5" }: { slug: string; className?: string }) {
  switch (slug) {
    case "household-shifting":
      return <Home className={className} aria-hidden="true" />;
    case "office-relocation":
      return <Building2 className={className} aria-hidden="true" />;
    case "local-shifting":
      return <MapPin className={className} aria-hidden="true" />;
    case "domestic-relocation":
      return <Truck className={className} aria-hidden="true" />;
    case "intercity-relocation":
      return <Route className={className} aria-hidden="true" />;
    case "vehicle-transportation":
      return <Wrench className={className} aria-hidden="true" />;
    case "bike-transportation":
      return <Bike className={className} aria-hidden="true" />;
    case "car-transportation":
      return <Car className={className} aria-hidden="true" />;
    case "packing-unpacking":
      return <Box className={className} aria-hidden="true" />;
    case "loading-unloading":
      return <PackageCheck className={className} aria-hidden="true" />;
    default:
      return <Truck className={className} aria-hidden="true" />;
  }
}
