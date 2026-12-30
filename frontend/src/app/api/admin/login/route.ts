import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient as createServerSsrClient } from "@/utils/supabase/server";
import {
  getSupabaseAdminClient,
  getSupabaseEnvConfig,
  isAdminRole,
} from "@/lib/crmAuth";

const emailLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

export async function POST(request: Request) {
  let body: { mode?: string; email?: string; password?: string };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  try {
    // Optional fallback Admin Passcode login
    if (body?.mode === "passcode") {
      const adminPass = process.env.ADMIN_PASSWORD;
      if (!adminPass) {
        return NextResponse.json(
          { error: "ADMIN_PASSWORD is not configured on the server." },
          { status: 500 }
        );
      }
      if (body?.password !== adminPass) {
        return NextResponse.json({ error: "Invalid admin passcode." }, { status: 401 });
      }
      const actor = {
        authenticated: true as const,
        authMethod: "admin_password" as const,
        id: null,
        name: "Super Admin",
        email: "admin@lotuspackers.local",
        role: "Admin",
        isAdmin: true,
      };
      return NextResponse.json({
        ok: true,
        success: true,
        user: actor,
        actor,
      });
    }

    const parsed = emailLoginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Email and password are required." },
        { status: 400 }
      );
    }

    const envConfig = getSupabaseEnvConfig();
    if (envConfig.missingError) {
      return NextResponse.json({ error: envConfig.missingError }, { status: 500 });
    }

    const supabaseAdmin = getSupabaseAdminClient();
    if (!supabaseAdmin) {
      return NextResponse.json(
        {
          error:
            "Missing Supabase key environment variable (SUPABASE_SERVICE_ROLE_KEY, SUPABASE_SECRET_KEY, NEXT_PUBLIC_SUPABASE_ANON_KEY, or NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY).",
        },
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
        { error: authError?.message || "Invalid email or password." },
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

    const actor = {
      authenticated: true as const,
      authMethod: "supabase" as const,
      id: crmUser.id,
      name: crmUser.name,
      email: crmUser.email,
      role: crmUser.role,
      isAdmin: isAdminRole(crmUser.role),
    };

    return NextResponse.json({
      ok: true,
      success: true,
      user: crmUser,
      actor,
    });
  } catch (err) {
    const message =
      err instanceof Error && err.message
        ? err.message
        : "Unexpected server error while signing in.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
