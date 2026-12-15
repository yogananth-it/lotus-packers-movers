import { Request, Response } from "express";
import { enquirySchema } from "../validators/enquiry.validator";
import { createEnquiry, listEnquiries } from "../services/enquiry.service";

export async function submitEnquiryHandler(req: Request, res: Response) {
  // Silently discard honeypot bot submissions
  if (typeof req.body?.website === "string" && req.body.website.trim().length > 0) {
    return res.status(200).json({
      success: true,
      leadId: "ignored-bot",
      message: "Enquiry received.",
    });
  }

  const parsed = enquirySchema.safeParse(req.body);
  if (!parsed.success) {
    const flattened = parsed.error.flatten().fieldErrors;
    const fieldErrors: Record<string, string> = {};
    for (const [key, msgs] of Object.entries(flattened)) {
      if (Array.isArray(msgs) && msgs.length > 0) {
        fieldErrors[key] = msgs[0];
      }
    }
    return res.status(400).json({
      success: false,
      error: "Please correct the highlighted fields and try again.",
      fieldErrors,
    });
  }

  try {
    const record = await createEnquiry(parsed.data);
    return res.status(201).json({
      success: true,
      leadId: record.id,
      message: "Enquiry submitted successfully. Our team will contact you shortly.",
      data: record,
    });
  } catch (err) {
    console.error("Error saving enquiry:", err);
    return res.status(500).json({
      success: false,
      error: "Unable to save your enquiry right now. Please try again shortly.",
    });
  }
}

export async function getEnquiriesHandler(_req: Request, res: Response) {
  try {
    const records = await listEnquiries();
    return res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (err) {
    console.error("Error fetching enquiries:", err);
    return res.status(500).json({
      success: false,
      error: "Unable to load enquiries.",
    });
  }
}