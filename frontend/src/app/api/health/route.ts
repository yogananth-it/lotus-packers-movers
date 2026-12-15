import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createClient } from "@/utils/supabase/server";

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return NextResponse.json(
      { ok: false, supabaseConfigured: false, error: "Supabase env vars missing" },
      { status: 500 }
    );
  }

  try {
    const cookieStore = await cookies();
    const supabase = createClient(cookieStore);
    const { error: sessionError } = await supabase.auth.getSession();

    const authSettingsRes = await fetch(`${supabaseUrl}/auth/v1/settings`, {
      method: "GET",
      headers: {
        apikey: supabaseKey,
      },
      cache: "no-store",
    });

    if (sessionError || !authSettingsRes.ok) {
      return NextResponse.json(
        {
          ok: false,
          supabaseConfigured: true,
          supabaseReachable: authSettingsRes.ok,
          authStatus: authSettingsRes.status,
          error: sessionError?.message || `Supabase Auth returned ${authSettingsRes.status}`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      supabaseConfigured: true,
      supabaseReachable: true,
      authStatus: authSettingsRes.status,
      supabaseUrl,
    });
  } catch (err) {
    return NextResponse.json(
      {
        ok: false,
        supabaseConfigured: true,
        supabaseReachable: false,
        error: err instanceof Error ? err.message : "Unknown Supabase error",
      },
      { status: 502 }
    );
  }
}
