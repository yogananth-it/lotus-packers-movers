import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { z } from "zod";

const createUserSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().trim().email("Valid email is required").max(150),
  role: z.string().trim().min(2, "Role is required").max(60),
  has_access: z.boolean().optional().default(true),
});

const patchUserSchema = z
  .object({
    id: z.string().trim().min(1, "User ID is required"),
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(100).optional(),
    email: z.string().trim().email("Valid email is required").max(150).optional(),
    role: z.string().trim().min(2, "Role is required").max(60).optional(),
    has_access: z.boolean().optional(),
  })
  .refine(
    (val) =>
      val.name !== undefined ||
      val.email !== undefined ||
      val.role !== undefined ||
      val.has_access !== undefined,
    { message: "No fields provided to update" }
  );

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
    .from("crm_users")
    .select("*")
    .order("name", { ascending: true });

  if (error) {
    const status = error.code === "42501" ? 403 : 500;
    return NextResponse.json(
      { error: error.message, code: error.code, users: [] },
      { status }
    );
  }

  return NextResponse.json({ users: data ?? [] });
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ error: "Server configuration missing" }, { status: 500 });
  }

  try {
    const body = await request.json();
    const parsed = createUserSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid user payload" },
        { status: 400 }
      );
    }

    const { data, error } = await supabase
      .from("crm_users")
      .insert([
        {
          name: parsed.data.name,
          email: parsed.data.email.toLowerCase(),
          role: parsed.data.role,
          has_access: parsed.data.has_access,
        },
      ])
      .select("*")
      .single();

    if (error) {
      const status = error.code === "42501" ? 403 : 500;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }

    return NextResponse.json({ success: true, user: data }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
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
    const parsed = patchUserSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload" },
        { status: 400 }
      );
    }

    const updates: Record<string, string | boolean> = {};
    if (parsed.data.name !== undefined) updates.name = parsed.data.name;
    if (parsed.data.email !== undefined) updates.email = parsed.data.email.toLowerCase();
    if (parsed.data.role !== undefined) updates.role = parsed.data.role;
    if (parsed.data.has_access !== undefined) updates.has_access = parsed.data.has_access;

    const { data, error } = await supabase
      .from("crm_users")
      .update(updates)
      .eq("id", parsed.data.id)
      .select("*")
      .single();

    if (error) {
      const status = error.code === "42501" ? 403 : 500;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }

    return NextResponse.json({ success: true, user: data });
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

  try {
    const { id } = await request.json();
    if (!id) {
      return NextResponse.json({ error: "User ID required" }, { status: 400 });
    }

    // Unassign any leads linked to this user before deletion
    await supabase.from("enquiries").update({ assigned_to: null }).eq("assigned_to", id);

    const { error } = await supabase.from("crm_users").delete().eq("id", id);
    if (error) {
      const status = error.code === "42501" ? 403 : 500;
      return NextResponse.json({ error: error.message, code: error.code }, { status });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
