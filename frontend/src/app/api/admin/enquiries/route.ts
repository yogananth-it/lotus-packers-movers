import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

const ALLOWED_LEAD_STATUSES = [
  "Booked",
  "Completed",
  "Payment Received",
  "Cancelled",
] as const;

const patchEnquirySchema = z
  .object({
    id: z.string().trim().min(1, "Enquiry ID is required"),
    status: z.enum(ALLOWED_LEAD_STATUSES).optional(),
    assigned_to: z.union([z.string().trim().min(1), z.null()]).optional(),
  })
  .refine((val) => val.status !== undefined || val.assigned_to !== undefined, {
    message: "Provide status or assigned_to to update",
  });

function isAuthorized(request: Request) {
  const authHeader = request.headers.get("x-admin-password");
  const adminPass = process.env.ADMIN_PASSWORD;
  return Boolean(adminPass && authHeader && authHeader === adminPass);
}

function getSupabase() {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Invalid admin password" }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Server configuration missing" }, { status: 500 });
  }

  const { data, error } = await supabase
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ enquiries: data ?? [] });
}

export async function PATCH(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Server configuration missing" }, { status: 500 });
  }

  try {
    const body = await request.json();
    const parsed = patchEnquirySchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload" },
        { status: 400 }
      );
    }

    const updates: Record<string, string | null> = {};
    if (parsed.data.status !== undefined) {
      updates.status = parsed.data.status;
    }
    if (parsed.data.assigned_to !== undefined) {
      updates.assigned_to = parsed.data.assigned_to;
    }

    const { data, error } = await supabase
      .from("enquiries")
      .update(updates)
      .eq("id", parsed.data.id)
      .select("*")
      .single();

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, enquiry: data });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Server configuration missing" }, { status: 500 });
  }

  const { id } = await request.json();
  if (!id) {
    return NextResponse.json({ error: "Enquiry ID required" }, { status: 400 });
  }

  const { error } = await supabase.from("enquiries").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}
