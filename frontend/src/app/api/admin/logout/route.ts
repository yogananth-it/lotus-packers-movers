import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { createClient as createServerSsrClient } from "@/utils/supabase/server";

export async function POST() {
  try {
    const cookieStore = await cookies();
    const ssrClient = createServerSsrClient(cookieStore);
    await ssrClient.auth.signOut();
  } catch {
    // Ignore cookie clearing errors when unauthenticated
  }
  return NextResponse.json({ success: true });
}
