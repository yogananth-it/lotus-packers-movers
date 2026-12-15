"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle2, Loader2, Lock, ShieldCheck } from "lucide-react";
import { services } from "@/data/services";
import { enquirySchema } from "@/lib/validation";

interface EnquiryFormProps {
  defaultService?: string;
  defaultMovingFrom?: string;
  heading?: string;
  subheading?: string;
  sourcePage?: string;
  id?: string;
  compact?: boolean;
}

type FieldErrors = Partial<
  Record<
    "name" | "mobile" | "email" | "movingFrom" | "movingTo" | "service" | "movingDate" | "message",
    string
  >
>;

function createIdempotencyKey(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `lpm-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function EnquiryForm({
  defaultService = "",
  defaultMovingFrom = "",
  heading = "Get a Free Moving Quote",
  subheading = "Share your move details below. Our coordinator will contact you with a transparent estimate.",
  sourcePage,
  id = "quote-form",
  compact = false,
}: EnquiryFormProps) {
  const router = useRouter();
  const baseId = useId();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [movingFrom, setMovingFrom] = useState(defaultMovingFrom);
  const [movingTo, setMovingTo] = useState("");
  const [service, setService] = useState(defaultService || services[0].name);
  const [movingDate, setMovingDate] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const idempotencyKeyRef = useRef<string>("");
  const dateInputRef = useRef<HTMLInputElement | null>(null);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [previewNotice, setPreviewNotice] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!idempotencyKeyRef.current) {
      idempotencyKeyRef.current = createIdempotencyKey();
    }
    if (dateInputRef.current) {
      dateInputRef.current.min = new Date().toISOString().split("T")[0];
    }
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (isSubmitting) return;

    setSubmitError(null);
    setPreviewNotice(null);

    const parsed = enquirySchema.safeParse({
      name,
      mobile,
      email,
      movingFrom,
      movingTo,
      service,
      movingDate: movingDate || undefined,
      message: message || undefined,
    });

    if (!parsed.success) {
      const fieldErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FieldErrors | undefined;
        if (key && !fieldErrors[key]) {
          fieldErrors[key] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...parsed.data,
          website: honeypot,
          idempotencyKey: idempotencyKeyRef.current || createIdempotencyKey(),
          sourcePage: sourcePage || (typeof window !== "undefined" ? window.location.pathname : "/"),
        }),
      });

      if (response.status === 404) {
        setPreviewNotice(
          "All form fields passed client-side validation. Backend API persistence (/api/enquiries) will be wired in Phase 3."
        );
        return;
      }

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (data?.fieldErrors && typeof data.fieldErrors === "object") {
          setErrors(data.fieldErrors as FieldErrors);
        }
        setSubmitError(data?.error || "Unable to submit your enquiry right now. Please try again.");
        return;
      }

      const params = new URLSearchParams();
      if (data?.leadId) params.set("ref", String(data.leadId));
      params.set("service", parsed.data.service);
      router.push(`/thank-you?${params.toString()}`);
    } catch {
      setSubmitError("Network error while submitting your enquiry. Please check your connection or call us directly.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section
      id={id}
      aria-labelledby={`${baseId}-heading`}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:p-7"
    >
      <div className="mb-5">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-[#E11D48]">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          No-Obligation Estimate
        </div>
        <h2
          id={`${baseId}-heading`}
          className="mt-2 font-heading text-xl font-bold text-[#0F2942] sm:text-2xl"
        >
          {heading}
        </h2>
        <p className="mt-1 text-sm text-slate-600">{subheading}</p>
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800"
        >
          {submitError}
        </div>
      )}

      {previewNotice && (
        <div
          role="status"
          className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
            <div>
              <p className="font-semibold">Frontend Validation Passed (Phase 2 Preview)</p>
              <p className="mt-0.5 text-emerald-800">{previewNotice}</p>
              <Link
                href="/thank-you?preview=1"
                className="mt-2 inline-block font-semibold text-[#0F2942] underline"
              >
                Preview Thank-You Page &rarr;
              </Link>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor={`${baseId}-website`}>Leave this field empty</label>
          <input
            id={`${baseId}-website`}
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className={`grid gap-4 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-4"}`}>
          <div>
            <label htmlFor={`${baseId}-name`} className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Customer Name <span className="text-[#E11D48]">*</span>
            </label>
            <input
              id={`${baseId}-name`}
              name="name"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? `${baseId}-name-err` : undefined}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
            />
            {errors.name && (
              <p id={`${baseId}-name-err`} role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${baseId}-mobile`} className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Mobile Number <span className="text-[#E11D48]">*</span>
            </label>
            <input
              id={`${baseId}-mobile`}
              name="mobile"
              type="tel"
              inputMode="tel"
              required
              autoComplete="tel"
              placeholder="10-digit mobile number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              aria-invalid={Boolean(errors.mobile)}
              aria-describedby={errors.mobile ? `${baseId}-mobile-err` : undefined}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
            />
            {errors.mobile && (
              <p id={`${baseId}-mobile-err`} role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.mobile}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${baseId}-email`} className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Email Address <span className="text-[#E11D48]">*</span>
            </label>
            <input
              id={`${baseId}-email`}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${baseId}-email-err` : undefined}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
            />
            {errors.email && (
              <p id={`${baseId}-email-err`} role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${baseId}-service`} className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Service Required <span className="text-[#E11D48]">*</span>
            </label>
            <select
              id={`${baseId}-service`}
              name="service"
              required
              value={service}
              onChange={(e) => setService(e.target.value)}
              aria-invalid={Boolean(errors.service)}
              aria-describedby={errors.service ? `${baseId}-service-err` : undefined}
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
            >
              {services.map((s) => (
                <option key={s.slug} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
            {errors.service && (
              <p id={`${baseId}-service-err`} role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.service}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${baseId}-from`} className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Moving From <span className="text-[#E11D48]">*</span>
            </label>
            <input
              id={`${baseId}-from`}
              name="movingFrom"
              type="text"
              required
              placeholder="City or locality"
              value={movingFrom}
              onChange={(e) => setMovingFrom(e.target.value)}
              aria-invalid={Boolean(errors.movingFrom)}
              aria-describedby={errors.movingFrom ? `${baseId}-from-err` : undefined}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
            />
            {errors.movingFrom && (
              <p id={`${baseId}-from-err`} role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.movingFrom}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${baseId}-to`} className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Moving To <span className="text-[#E11D48]">*</span>
            </label>
            <input
              id={`${baseId}-to`}
              name="movingTo"
              type="text"
              required
              placeholder="Destination city or locality"
              value={movingTo}
              onChange={(e) => setMovingTo(e.target.value)}
              aria-invalid={Boolean(errors.movingTo)}
              aria-describedby={errors.movingTo ? `${baseId}-to-err` : undefined}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
            />
            {errors.movingTo && (
              <p id={`${baseId}-to-err`} role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.movingTo}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${baseId}-date`} className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Moving Date
            </label>
            <input
              ref={dateInputRef}
              id={`${baseId}-date`}
              name="movingDate"
              type="date"
              value={movingDate}
              onChange={(e) => setMovingDate(e.target.value)}
              aria-invalid={Boolean(errors.movingDate)}
              aria-describedby={errors.movingDate ? `${baseId}-date-err` : undefined}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
            />
            {errors.movingDate && (
              <p id={`${baseId}-date-err`} role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.movingDate}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`${baseId}-message`} className="block text-xs font-semibold uppercase tracking-wide text-slate-700">
              Additional Message
            </label>
            <input
              id={`${baseId}-message`}
              name="message"
              type="text"
              placeholder="e.g., 2BHK, 3rd floor with lift"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? `${baseId}-msg-err` : undefined}
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0F2942] focus:outline-none focus:ring-2 focus:ring-[#0F2942]/15"
            />
            {errors.message && (
              <p id={`${baseId}-msg-err`} role="alert" className="mt-1 text-xs font-medium text-red-600">
                {errors.message}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <Lock className="h-3.5 w-3.5 text-[#134E5E]" aria-hidden="true" />
            Your contact details are used strictly to prepare your moving quotation.
          </p>
          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E11D48] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#BE123C] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting...
              </>
            ) : (
              "Get Free Moving Quote"
            )}
          </button>
        </div>
      </form>
    </section>
  );
}
