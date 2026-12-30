import { NextResponse } from "next/server";
import { resolveCrmActor } from "@/lib/crmAuth";

export async function GET(request: Request) {
  const auth = await resolveCrmActor(request);
  if (!auth.ok) {
    return NextResponse.json({ authenticated: false, error: auth.error }, { status: auth.status });
  }
  return NextResponse.json({ authenticated: true, actor: auth.actor });
}
