import { createClient as createSupabaseClient, SupabaseClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { createClient as createServerSsrClient } from "@/utils/supabase/server";

export type CrmRole = "Admin" | "Sales Executive" | "Coordinator" | string;

export interface CrmUserRecord {
  id: string;
  name: string;
  email: string;
  role: CrmRole;
  has_access: boolean;
  created_at?: string;
}

export interface CrmActor {
  authenticated: true;
  authMethod: "supabase" | "admin_password";
  id: string | null;
  name: string;
  email: string;
  role: CrmRole;
  isAdmin: boolean;
}

export function isAdminRole(role?: string | null): boolean {
  return Boolean(role && role.trim().toLowerCase() === "admin");
}

export function getSupabaseEnvConfig(): {
  url: string | null;
  publicOrServerKey: string | null;
  adminKey: string | null;
  missingError: string | null;
} {
  const url =
    process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL || null;
  const publicOrServerKey =
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    null;
  const adminKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    null;

  if (!url) {
    return {
      url: null,
      publicOrServerKey,
      adminKey,
      missingError:
        "Missing Supabase URL environment variable (NEXT_PUBLIC_SUPABASE_URL or SUPABASE_URL).",
    };
  }

  if (!publicOrServerKey) {
    return {
      url,
      publicOrServerKey: null,
      adminKey,
      missingError:
        "Missing Supabase key environment variable (NEXT_PUBLIC_SUPABASE_ANON_KEY, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY, or SUPABASE_SERVICE_ROLE_KEY).",
    };
  }

  return { url, publicOrServerKey, adminKey, missingError: null };
}

export function getSupabaseAdminClient(): SupabaseClient | null {
  const { url, adminKey, publicOrServerKey } = getSupabaseEnvConfig();
  const key = adminKey || publicOrServerKey;

  if (!url || !key) {
    return null;
  }

  return createSupabaseClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

export function getAppBaseUrl(request: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) {
    return configured.replace(/\/+$/, "");
  }
  const reqUrl = new URL(request.url);
  const proto =
    request.headers.get("x-forwarded-proto") || reqUrl.protocol.replace(":", "");
  const host = request.headers.get("x-forwarded-host") || reqUrl.host;
  return `${proto}://${host}`;
}

export type ResolveActorResult =
  | { ok: true; actor: CrmActor; supabaseAdmin: SupabaseClient }
  | { ok: false; status: 401 | 403 | 500; error: string };

/**
 * Resolves the current CRM caller from either:
 * 1) A Supabase Auth session cookie (checked against public.crm_users + has_access)
 * 2) An optional fallback x-admin-password header matching ADMIN_PASSWORD (Admin role)
 */
export async function resolveCrmActor(request: Request): Promise<ResolveActorResult> {
  const envCheck = getSupabaseEnvConfig();
  const supabaseAdmin = getSupabaseAdminClient();
  if (!supabaseAdmin) {
    return {
      ok: false,
      status: 500,
      error:
        envCheck.missingError ||
        "Server Supabase configuration missing (SUPABASE_SERVICE_ROLE_KEY / SUPABASE_SECRET_KEY).",
    };
  }

  // 1. Check fallback master admin password header if provided
  const headerPass = request.headers.get("x-admin-password");
  const adminPass = process.env.ADMIN_PASSWORD;
  if (adminPass && headerPass && headerPass === adminPass) {
    return {
      ok: true,
      supabaseAdmin,
      actor: {
        authenticated: true,
        authMethod: "admin_password",
        id: null,
        name: "Super Admin",
        email: "admin@lotuspackers.local",
        role: "Admin",
        isAdmin: true,
      },
    };
  }

  // 2. Check Supabase Auth session cookie (or Bearer token if supplied)
  try {
    let authUserEmail: string | undefined;

    const authHeader = request.headers.get("authorization");
    if (authHeader?.toLowerCase().startsWith("bearer ")) {
      const token = authHeader.slice(7).trim();
      if (token) {
        const { data } = await supabaseAdmin.auth.getUser(token);
        authUserEmail = data.user?.email ?? undefined;
      }
    }

    if (!authUserEmail) {
      const cookieStore = await cookies();
      const ssrClient = createServerSsrClient(cookieStore);
      const { data, error } = await ssrClient.auth.getUser();
      if (!error && data.user?.email) {
        authUserEmail = data.user.email;
      }
    }

    if (!authUserEmail) {
      return {
        ok: false,
        status: 401,
        error: "Authentication required. Please log in.",
      };
    }

    const { data: crmUser, error: crmErr } = await supabaseAdmin
      .from("crm_users")
      .select("*")
      .ilike("email", authUserEmail.trim())
      .maybeSingle();

    if (crmErr) {
      return {
        ok: false,
        status: 500,
        error: crmErr.message,
      };
    }

    if (!crmUser) {
      return {
        ok: false,
        status: 403,
        error: "Your account is not authorized for CRM access.",
      };
    }

    if (!crmUser.has_access) {
      return {
        ok: false,
        status: 403,
        error: "Your CRM access has been revoked. Contact an administrator.",
      };
    }

    return {
      ok: true,
      supabaseAdmin,
      actor: {
        authenticated: true,
        authMethod: "supabase",
        id: crmUser.id,
        name: crmUser.name,
        email: crmUser.email,
        role: crmUser.role,
        isAdmin: isAdminRole(crmUser.role),
      },
    };
  } catch {
    return {
      ok: false,
      status: 401,
      error: "Invalid or expired session. Please log in again.",
    };
  }
}
