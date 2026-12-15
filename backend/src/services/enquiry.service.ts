import { env } from "../config/env";
import { prisma, getSupabaseAdmin } from "../database/clients";
import { ValidatedEnquiry } from "../validators/enquiry.validator";

export async function createEnquiry(data: ValidatedEnquiry) {
  if (env.DB_PROVIDER === "supabase") {
    const supabase = getSupabaseAdmin();
    const { data: inserted, error } = await supabase
      .from("enquiries")
      .insert([
        {
          name: data.name,
          mobile: data.mobile,
          email: data.email,
          moving_from: data.movingFrom,
          moving_to: data.movingTo,
          service: data.service,
          moving_date: data.movingDate || null,
          message: data.message || null,
          status: "new",
        },
      ])
      .select()
      .single();

    if (error) {
      throw new Error(`Supabase insert failed: ${error.message}`);
    }
    return inserted;
  }

  return prisma.enquiry.create({
    data: {
      name: data.name,
      mobile: data.mobile,
      email: data.email,
      movingFrom: data.movingFrom,
      movingTo: data.movingTo,
      service: data.service,
      movingDate: data.movingDate || null,
      message: data.message || null,
      status: "new",
    },
  });
}

export async function listEnquiries() {
  if (env.DB_PROVIDER === "supabase") {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      throw new Error(`Supabase fetch failed: ${error.message}`);
    }
    return data;
  }

  return prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
  });
}