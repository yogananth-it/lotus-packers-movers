"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";

const CALLBACK_TIMEOUT_MS = 8000;

function withTimeout<T>(promise: Promise<T>, ms: number, timeoutMessage: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(timeoutMessage)), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

export default function AuthCallbackPage() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const mountedRef = useRef(true);
  const settledRef = useRef(false);
  const inFlightRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    mountedRef.current = true;

    const watchdogTimer = setTimeout(() => {
      if (!settledRef.current && mountedRef.current) {
        settledRef.current = true;
        setErrorMessage(
          "Verification took too long or timed out. Your invitation link may have expired—please try again or return to CRM Login."
        );
        setLoading(false);
      }
    }, CALLBACK_TIMEOUT_MS);

    async function verifyCallback(): Promise<void> {
      const searchParams = new URLSearchParams(window.location.search);
      const hashParams = new URLSearchParams(window.location.hash.replace(/^#/, ""));

      const urlError =
        searchParams.get("error_description") ||
        searchParams.get("error") ||
        hashParams.get("error_description") ||
        hashParams.get("error");

      if (urlError) {
        throw new Error(urlError);
      }

      const accessToken = hashParams.get("access_token");
      const refreshToken = hashParams.get("refresh_token");
      const code = searchParams.get("code");
      const tokenHash = searchParams.get("token_hash");
      const type = searchParams.get("type") as EmailOtpType | null;

      const supabase = createClient();

      if (accessToken && refreshToken) {
        const { error } = await withTimeout(
          supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          }),
          7000,
          "Verification timed out while setting your session."
        );
        if (error) {
          const { data: fallback } = await withTimeout(
            supabase.auth.getSession(),
            3000,
            "Session check timed out."
          );
          if (!fallback.session) throw error;
        }
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
        return;
      }

      if (code) {
        const { error } = await withTimeout(
          supabase.auth.exchangeCodeForSession(code),
          7000,
          "Verification timed out while exchanging authorization code."
        );
        if (error) {
          const { data: fallback } = await withTimeout(
            supabase.auth.getSession(),
            3000,
            "Session check timed out."
          );
          if (!fallback.session) throw error;
        }
        return;
      }

      if (tokenHash && type) {
        const { error } = await withTimeout(
          supabase.auth.verifyOtp({
            token_hash: tokenHash,
            type,
          }),
          7000,
          "Verification timed out while confirming invitation token."
        );
        if (error) throw error;
        return;
      }

      const { data: existingSession, error: sessionErr } = await withTimeout(
        supabase.auth.getSession(),
        4000,
        "Verification timed out while checking your session."
      );
      if (sessionErr) throw sessionErr;
      if (existingSession.session) {
        return;
      }

      throw new Error(
        "No invitation token or verification code was found. Please open the invite link from your email again."
      );
    }

    if (!inFlightRef.current) {
      inFlightRef.current = verifyCallback();
    }

    inFlightRef.current
      .then(() => {
        if (settledRef.current || !mountedRef.current) return;
        settledRef.current = true;
        clearTimeout(watchdogTimer);
        router.replace("/admin/set-password");
      })
      .catch((err) => {
        if (settledRef.current || !mountedRef.current) return;
        settledRef.current = true;
        clearTimeout(watchdogTimer);
        setErrorMessage(
          err instanceof Error ? err.message : "Unable to verify invitation link."
        );
        setLoading(false);
      });

    return () => {
      mountedRef.current = false;
      clearTimeout(watchdogTimer);
    };
  }, [router]);

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center shadow-xl">
        {loading && !errorMessage ? (
          <>
            <div
              className="mx-auto mb-4 h-8 w-8 animate-spin rounded-full border-2 border-slate-700 border-t-[#3b82f6]"
              aria-hidden="true"
            />
            <h1 className="text-xl font-bold text-white">Verifying Your Invitation...</h1>
            <p className="mt-2 text-sm text-slate-400">
              Please wait while we confirm your Lotus Packers CRM invite link.
            </p>
          </>
        ) : (
          <>
            <h1 className="text-xl font-bold text-red-400">Invitation Verification Failed</h1>
            <p className="mt-2 text-sm text-slate-300">
              {errorMessage || "Unable to verify your invitation link."}
            </p>
            <Link
              href="/admin"
              className="mt-6 inline-block rounded-lg bg-[#0052CC] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0041A3]"
            >
              Back to CRM Login
            </Link>
          </>
        )}
      </div>
    </main>
  );
}
