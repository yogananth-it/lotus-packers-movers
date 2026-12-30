import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient as createServerSsrClient } from "@/utils/supabase/server";
import { getSupabaseAdminClient, isAdminRole } from "@/lib/crmAuth";

const emailLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // Optional fallback Admin Passcode login
    if (body?.mode === "passcode") {
      const adminPass = process.env.ADMIN_PASSWORD;
      if (!adminPass || body?.password !== adminPass) {
        return NextResponse.json({ error: "Invalid admin passcode" }, { status: 401 });
      }
      return NextResponse.json({
        success: true,
        actor: {
          authenticated: true,
          authMethod: "admin_password",
          id: null,
          name: "Super Admin",
          email: "admin@lotuspackers.local",
          role: "Admin",
          isAdmin: true,
        },
      });
    }

    const parsed = emailLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Email and password are required." },
        { status: 400 }
      );
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        { error: "Server Supabase configuration missing." },
        { status: 500 }
      );
    }

    const cookieStore = await cookies();
    const ssrClient = createServerSsrClient(cookieStore);

    const { data: authData, error: authError } = await ssrClient.auth.signInWithPassword({
      email: parsed.data.email.toLowerCase(),
      password: parsed.data.password,
    });

    if (authError || !authData.user?.email) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const { data: crmUser, error: crmErr } = await supabaseAdmin
      .from("crm_users")
      .select("*")
      .ilike("email", authData.user.email.trim())
      .maybeSingle();

    if (crmErr) {
      await ssrClient.auth.signOut();
      return NextResponse.json({ error: crmErr.message }, { status: 500 });
    }

    if (!crmUser) {
      await ssrClient.auth.signOut();
      return NextResponse.json(
        { error: "Your account is not registered in CRM User Management." },
        { status: 403 }
      );
    }

    if (!crmUser.has_access) {
      await ssrClient.auth.signOut();
      return NextResponse.json(
        { error: "Your CRM access has been revoked by an administrator." },
        { status: 403 }
      );
    }

    return NextResponse.json({
      success: true,
      actor: {
        authenticated: true,
        authMethod: "supabase",
        id: crmUser.id,
        name: crmUser.name,
        email: crmUser.email,
        role: crmUser.role,
        isAdmin: isAdminRole(crmUser.role),
      },
    });
  } catch {
    return NextResponse.json({ error: "Unable to process login request." }, { status: 400 });
  }
}
