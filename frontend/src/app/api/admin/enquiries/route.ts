import { NextResponse } from "next/server";
import { z } from "zod";
import { resolveCrmActor } from "@/lib/crmAuth";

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

export async function GET(request: Request) {
  const auth = await resolveCrmActor(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const { data, error } = await auth.supabaseAdmin
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ enquiries: data ?? [], actor: auth.actor });
}

export async function PATCH(request: Request) {
  const auth = await resolveCrmActor(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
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

    const { data, error } = await auth.supabaseAdmin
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
  const auth = await resolveCrmActor(request);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  if (!auth.actor.isAdmin) {
    return NextResponse.json(
      { error: "Forbidden: Only Admin users can delete enquiries." },
      { status: 403 }
    );
  }

  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "Enquiry ID required" }, { status: 400 });
    }

    const { error } = await auth.supabaseAdmin.from("enquiries").delete().eq("id", id);
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
