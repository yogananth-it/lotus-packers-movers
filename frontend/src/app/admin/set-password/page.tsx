"use client";

import { FormEvent, Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import type { EmailOtpType } from "@supabase/supabase-js";
import { createClient } from "@/utils/supabase/client";
import { LotusLogo } from "@/components/ui/LotusLogo";

function SetPasswordContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [checkingSession, setCheckingSession] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let active = true;

    async function ensureSession() {
      try {
        const supabase = createClient();

        const code = searchParams.get("code");
        const tokenHash = searchParams.get("token_hash");
        const type = searchParams.get("type") as EmailOtpType | null;

        if (code) {
          await supabase.auth.exchangeCodeForSession(code);
        } else if (tokenHash && type) {
          await supabase.auth.verifyOtp({ token_hash: tokenHash, type });
        } else if (typeof window !== "undefined" && window.location.hash) {
          const hashParams = new URLSearchParams(window.location.hash.slice(1));
          const accessToken = hashParams.get("access_token");
          const refreshToken = hashParams.get("refresh_token");
          if (accessToken && refreshToken) {
            await supabase.auth.setSession({
              access_token: accessToken,
              refresh_token: refreshToken,
            });
          }
        }

        const { data, error: userErr } = await supabase.auth.getUser();
        if (!active) return;

        if (userErr || !data.user?.email) {
          setError("Your invite session is missing or expired. Open the link from your email again.");
        } else {
          setUserEmail(data.user.email);
        }
      } catch {
        if (active) {
          setError("Unable to verify your invitation session.");
        }
      } finally {
        if (active) setCheckingSession(false);
      }
    }

    ensureSession();
    return () => {
      active = false;
    };
  }, [searchParams]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setSubmitting(true);
    try {
      const supabase = createClient();
      const { error: updateErr } = await supabase.auth.updateUser({ password });
      if (updateErr) {
        setError(updateErr.message);
        return;
      }

      // Sign out so user logs into /admin cleanly with their email and new password
      await supabase.auth.signOut();
      setSuccess(true);
      setTimeout(() => {
        router.push("/admin");
      }, 1500);
    } catch {
      setError("Failed to save password. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
        <div className="mb-6 flex justify-center">
          <LotusLogo inverted compact />
        </div>

        <h1 className="text-xl font-bold text-center text-white">Set Your CRM Password</h1>

        {checkingSession ? (
          <p className="mt-4 text-center text-sm text-slate-400">
            Verifying your invitation session...
          </p>
        ) : success ? (
          <div className="mt-5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-center text-sm text-emerald-200">
            <p className="font-semibold">Password saved successfully!</p>
            <p className="mt-1 text-xs text-emerald-300">
              Redirecting to CRM login...
            </p>
            <Link
              href="/admin"
              className="mt-4 inline-block rounded-lg bg-[#0052CC] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0041A3]"
            >
              Log in to CRM Now
            </Link>
          </div>
        ) : !userEmail ? (
          <div className="mt-5 space-y-4 text-center">
            <p className="text-sm text-red-400">{error}</p>
            <Link
              href="/admin"
              className="inline-block rounded-lg bg-[#0052CC] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0041A3]"
            >
              Back to CRM Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            <p className="text-center text-xs text-slate-400">
              Invited account: <span className="font-semibold text-blue-300">{userEmail}</span>
            </p>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                New Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 8 characters"
                minLength={8}
                required
                className="w-full px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Confirm Password
              </label>
              <input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                minLength={8}
                required
                className="w-full px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {error && <p className="text-sm text-red-400">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-lg bg-[#0052CC] hover:bg-[#0041A3] text-sm font-semibold text-white transition disabled:opacity-50"
            >
              {submitting ? "Saving Password..." : "Set Password & Continue"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}

export default function SetPasswordPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-sm text-slate-300">
            Loading password setup...
          </div>
        </main>
      }
    >
      <SetPasswordContent />
    </Suspense>
  );
}
