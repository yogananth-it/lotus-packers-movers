"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";

function AuthCallbackHandler() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function handleCallback() {
      const supabase = createClient();
      const nextParam = searchParams.get("next") || "/admin/set-password";
      const safeNext = nextParam.startsWith("/") ? nextParam : "/admin/set-password";

      const code = searchParams.get("code");
      const tokenHash = searchParams.get("token_hash");
      const type = searchParams.get("type") as EmailOtpType | null;
      const errDesc = searchParams.get("error_description") || searchParams.get("error");

      if (errDesc) {
        if (active) setErrorMessage(errDesc);
        return;
      }

      try {
        if (code) {
          const { error } = await supabase.auth.exchangeCodeForSession(code);
          if (error) throw error;
          router.replace(safeNext);
          return;
        }

        if (tokenHash && type) {
          const { error } = await supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type,
          });
          if (error) throw error;
          router.replace(safeNext);
          return;
        }

        // Handle implicit hash fragment (#access_token=...&refresh_token=...)
        if (typeof window !== "undefined" && window.location.hash) {
          const hashParams = new URLSearchParams(window.location.hash.slice(1));
          const accessToken = hashParams.get("access_token");
          const refreshToken = hashParams.get("refresh_token");
          const hashError = hashParams.get("error_description") || hashParams.get("error");

          if (hashError) {
            throw new Error(hashError);
          }

          if (accessToken && refreshToken) {
            const { error } = await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            });
            if (error) throw error;
            router.replace(safeNext);
            return;
          }
        }

        const { data } = await supabase.auth.getSession();
        if (data.session) {
          router.replace(safeNext);
          return;
        }

        throw new Error("Invalid or expired invitation link. Please ask an Admin to re-invite you.");
      } catch (err) {
        if (active) {
          setErrorMessage(
            err instanceof Error ? err.message : "Unable to verify invitation link."
          );
        }
      }
    }

    handleCallback();
    return () => {
      active = false;
    };
  }, [router, searchParams]);

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
        {errorMessage ? (
          <>
            <h1 className="text-xl font-bold text-red-400">Invitation Verification Failed</h1>
            <p className="mt-2 text-sm text-slate-300">{errorMessage}</p>
            <Link
              href="/admin"
              className="mt-6 inline-block rounded-lg bg-[#0052CC] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0041A3]"
            >
              Go to CRM Login
            </Link>
          </>
        ) : (
          <>
            <h1 className="text-xl font-bold text-white">Verifying Your Invitation...</h1>
            <p className="mt-2 text-sm text-slate-400">
              Please wait while we confirm your Lotus Packers CRM invite link.
            </p>
          </>
        )}
      </div>
    </main>
  );
}

export default function AuthCallbackPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-sm text-slate-300">
            Verifying invitation...
          </div>
        </main>
      }
    >
      <AuthCallbackHandler />
    </Suspense>
  );
}
