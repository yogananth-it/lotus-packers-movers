import { z } from "zod";
import { services } from "@/data/services";

const serviceNames = services.map((s) => s.name);

export const enquirySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  mobile: z
    .string()
    .trim()
    .transform((val) => val.replace(/[\s\-()]/g, "").replace(/^(\+91|91|0)/, ""))
    .pipe(
      z
        .string()
        .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number.")
    ),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(150, "Email address is too long."),
  movingFrom: z
    .string()
    .trim()
    .min(2, "Please enter your pickup city or locality.")
    .max(150, "Pickup location is too long."),
  movingTo: z
    .string()
    .trim()
    .min(2, "Please enter your destination city or locality.")
    .max(150, "Destination location is too long."),
  service: z
    .string()
    .trim()
    .refine((val) => serviceNames.includes(val), {
      message: "Please select a valid moving service.",
    }),
  movingDate: z
    .string()
    .trim()
    .optional()
    .refine(
      (val) => {
        if (!val) return true;
        const parsed = new Date(`${val}T00:00:00`);
        if (Number.isNaN(parsed.getTime())) return false;
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const maxFuture = new Date();
        maxFuture.setFullYear(maxFuture.getFullYear() + 2);
        return parsed >= today && parsed <= maxFuture;
      },
      { message: "Please select today or a future moving date (within 2 years)." }
    ),
  message: z
    .string()
    .trim()
    .max(1000, "Additional message must be 1000 characters or fewer.")
    .optional(),
});

export type EnquiryFormValues = z.input<typeof enquirySchema>;
export type ValidatedEnquiry = z.output<typeof enquirySchema>;
