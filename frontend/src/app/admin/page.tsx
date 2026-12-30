"use client";

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Eye, EyeOff, Menu, RefreshCw, X } from "lucide-react";
import { LotusLogo } from "@/components/ui/LotusLogo";

type LeadStatus = "Booked" | "Completed" | "Payment Received" | "Cancelled";

const LEAD_STATUS_OPTIONS: LeadStatus[] = [
  "Booked",
  "Completed",
  "Payment Received",
  "Cancelled",
];

interface Enquiry {
  id: string;
  name: string;
  mobile: string;
  email: string;
  moving_from: string;
  moving_to: string;
  service: string;
  moving_date: string | null;
  message: string | null;
  status: string | null;
  assigned_to: string | null;
  created_at?: string;
}

interface CrmUser {
  id: string;
  name: string;
  email: string;
  role: string;
  has_access: boolean;
  created_at?: string;
}

interface CrmActor {
  authenticated: boolean;
  authMethod: "supabase" | "admin_password";
  id: string | null;
  name: string;
  email: string;
  role: string;
  isAdmin: boolean;
}

function getIstParts(iso?: string): {
  dateStr: string;
  timeDisplay: string;
  time24: string;
} {
  if (!iso) return { dateStr: "-", timeDisplay: "-", time24: "" };
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return { dateStr: "-", timeDisplay: "-", time24: "" };
  }

  const dateStr = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(date);

  const timeDisplay = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  }).format(date);

  const time24 = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(date);

  return { dateStr, timeDisplay, time24 };
}

function getStatusBadgeClasses(status: string | null): string {
  switch (status) {
    case "Booked":
      return "bg-blue-500/20 text-blue-300 border-blue-500/40";
    case "Completed":
      return "bg-emerald-500/20 text-emerald-300 border-emerald-500/40";
    case "Payment Received":
      return "bg-cyan-500/20 text-cyan-300 border-cyan-500/40";
    case "Cancelled":
      return "bg-red-500/20 text-red-300 border-red-500/40";
    default:
      return "bg-slate-700/60 text-slate-300 border-slate-600";
  }
}

export default function AdminDashboardPage() {
  const [loginMode, setLoginMode] = useState<"email" | "passcode">("email");
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [adminPasscode, setAdminPasscode] = useState("");

  const [checkingSession, setCheckingSession] = useState(true);
  const [authenticated, setAuthenticated] = useState(false);
  const [currentActor, setCurrentActor] = useState<CrmActor | null>(null);
  const [activeTab, setActiveTab] = useState<"leads" | "users">("leads");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [users, setUsers] = useState<CrmUser[]>([]);
  const [usersError, setUsersError] = useState("");
  const [inviteNotice, setInviteNotice] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [savingLeadId, setSavingLeadId] = useState<string | null>(null);

  // Advanced lead filters
  const [search, setSearch] = useState("");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [timeSlot, setTimeSlot] = useState("all");
  const [timeFrom, setTimeFrom] = useState("");
  const [timeTo, setTimeTo] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [assignedFilter, setAssignedFilter] = useState("All");

  // User Management form & inline edit state
  const [newUserName, setNewUserName] = useState("");
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [showNewUserPassword, setShowNewUserPassword] = useState(false);
  const [newUserRole, setNewUserRole] = useState("Sales Executive");
  const [newUserAccess, setNewUserAccess] = useState(true);
  const [userSubmitting, setUserSubmitting] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [editUserName, setEditUserName] = useState("");
  const [editUserEmail, setEditUserEmail] = useState("");
  const [editUserRole, setEditUserRole] = useState("");
  const [editUserPassword, setEditUserPassword] = useState("");
  const [showEditUserPassword, setShowEditUserPassword] = useState(false);

  const isAdmin = Boolean(
    currentActor?.isAdmin || currentActor?.role?.trim().toLowerCase() === "admin"
  );

  const buildAuthHeaders = useCallback(
    (extra?: Record<string, string>, passcodeOverride?: string): Record<string, string> => {
      const headers: Record<string, string> = { ...(extra || {}) };
      const pass = passcodeOverride ?? adminPasscode;
      if (pass) {
        headers["x-admin-password"] = pass;
      }
      return headers;
    },
    [adminPasscode]
  );

  const fetchAllData = useCallback(
    async (passcodeOverride?: string) => {
      setLoading(true);
      setError("");
      setUsersError("");
      try {
        const headers = buildAuthHeaders(undefined, passcodeOverride);
        const [enqRes, usersRes] = await Promise.all([
          fetch("/api/admin/enquiries", { headers }),
          fetch("/api/admin/users", { headers }),
        ]);

        const enqData = await enqRes.json().catch(() => ({}));
        if (!enqRes.ok) {
          setError(enqData.error || "Session expired or access denied.");
          setAuthenticated(false);
          setCurrentActor(null);
          return;
        }

        setEnquiries(enqData.enquiries || []);
        if (enqData.actor) {
          setCurrentActor(enqData.actor);
        }
        setAuthenticated(true);

        const usersData = await usersRes.json().catch(() => ({}));
        if (usersRes.ok) {
          setUsers(usersData.users || []);
        } else {
          setUsers([]);
          setUsersError(usersData.error || "Unable to load CRM users.");
        }
      } catch {
        setError("Network error while connecting to CRM backend");
      } finally {
        setLoading(false);
      }
    },
    [buildAuthHeaders]
  );

  useEffect(() => {
    let active = true;
    async function restoreSession() {
      try {
        const res = await fetch("/api/admin/me");
        const data = await res.json().catch(() => ({}));
        if (!active) return;

        if (res.ok && data.authenticated && data.actor) {
          setCurrentActor(data.actor);
          setAuthenticated(true);
          await fetchAllData();
        } else if (res.status === 403 && data.error) {
          setError(data.error);
          await fetch("/api/admin/logout", { method: "POST" });
        }
      } catch {
        // Stay on login screen
      } finally {
        if (active) setCheckingSession(false);
      }
    }
    restoreSession();
    return () => {
      active = false;
    };
  }, [fetchAllData]);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  async function handleLoginSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const payload =
        loginMode === "email"
          ? { email: loginEmail, password: loginPassword }
          : { mode: "passcode", password: adminPasscode };

      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setError(data.error || "Login failed");
        setAuthenticated(false);
        return;
      }

      if (data.actor) {
        setCurrentActor(data.actor);
      }
      setAuthenticated(true);
      await fetchAllData(loginMode === "passcode" ? adminPasscode : "");
    } catch {
      setError("Network error during login");
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    setMenuOpen(false);
    await fetch("/api/admin/logout", { method: "POST" }).catch(() => {});
    setAuthenticated(false);
    setCurrentActor(null);
    setLoginPassword("");
    setAdminPasscode("");
    setEnquiries([]);
    setUsers([]);
  }

  async function handleLeadUpdate(
    id: string,
    patch: { status?: LeadStatus; assigned_to?: string | null }
  ) {
    setSavingLeadId(id);
    try {
      const res = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: buildAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ id, ...patch }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        alert(data.error || "Failed to update lead");
        return;
      }
      setEnquiries((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, ...(data.enquiry || patch) } : item
        )
      );
    } catch {
      alert("Network error while updating lead");
    } finally {
      setSavingLeadId(null);
    }
  }

  async function handleDeleteLead(id: string) {
    if (!isAdmin) return;
    if (!confirm("Delete this customer enquiry permanently?")) return;
    const res = await fetch("/api/admin/enquiries", {
      method: "DELETE",
      headers: buildAuthHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ id }),
    });
    const data = await res.json().catch(() => ({}));
    if (res.ok) {
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
    } else {
      alert(data.error || "Failed to delete enquiry");
    }
  }

  async function handleCreateUser(e: FormEvent) {
    e.preventDefault();
    if (!isAdmin) return;
    setUsersError("");
    setInviteNotice("");

    if (newUserPassword.length < 6) {
      setUsersError("Password must be at least 6 characters long.");
      return;
    }

    const createdEmail = newUserEmail.trim().toLowerCase();
    setUserSubmitting(true);
    try {
      const res = await fetch("/api/admin/users", {
        method: "POST",
        headers: buildAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({
          name: newUserName,
          email: createdEmail,
          password: newUserPassword,
          role: newUserRole,
          has_access: newUserAccess,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setUsersError(data.error || "Failed to create CRM user");
        return;
      }
      if (data.user) {
        setUsers((prev) => [...prev, data.user]);
      }
      setInviteNotice(
        data.message ||
          `User created for ${createdEmail}. Share these login credentials with the user.`
      );
      setNewUserName("");
      setNewUserEmail("");
      setNewUserPassword("");
      setShowNewUserPassword(false);
      setNewUserRole("Sales Executive");
      setNewUserAccess(true);
    } catch {
      setUsersError("Network error while creating user");
    } finally {
      setUserSubmitting(false);
    }
  }

  async function handleUpdateUser(
    id: string,
    patch: {
      name?: string;
      email?: string;
      role?: string;
      has_access?: boolean;
      password?: string;
    }
  ) {
    if (!isAdmin) return;
    setUsersError("");
    setInviteNotice("");

    if (patch.password !== undefined && patch.password.length < 6) {
      setUsersError("New password must be at least 6 characters long.");
      return;
    }

    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: buildAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ id, ...patch }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setUsersError(data.error || "Failed to update user");
        return;
      }
      setUsers((prev) =>
        prev.map((u) => {
          if (u.id !== id) return u;
          const nextUser = { ...u, ...(data.user || {}) };
          if (patch.name !== undefined && !data.user) nextUser.name = patch.name;
          if (patch.email !== undefined && !data.user) nextUser.email = patch.email;
          if (patch.role !== undefined && !data.user) nextUser.role = patch.role;
          if (patch.has_access !== undefined && !data.user) nextUser.has_access = patch.has_access;
          return nextUser;
        })
      );
      if (data.passwordUpdated && data.user?.email) {
        setInviteNotice(
          `Password updated for ${data.user.email}. Share the new password with the user.`
        );
      }
      setEditingUserId(null);
      setEditUserPassword("");
      setShowEditUserPassword(false);
    } catch {
      setUsersError("Network error while updating user");
    }
  }

  async function handleDeleteUser(user: CrmUser) {
    if (!isAdmin) return;
    if (!confirm(`Delete CRM user "${user.name}"? Assigned leads will become unassigned.`)) {
      return;
    }
    setUsersError("");
    try {
      const res = await fetch("/api/admin/users", {
        method: "DELETE",
        headers: buildAuthHeaders({ "Content-Type": "application/json" }),
        body: JSON.stringify({ id: user.id }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setUsersError(data.error || "Failed to delete user");
        return;
      }
      setUsers((prev) => prev.filter((u) => u.id !== user.id));
      setEnquiries((prev) =>
        prev.map((item) =>
          item.assigned_to === user.id ? { ...item, assigned_to: null } : item
        )
      );
    } catch {
      setUsersError("Network error while deleting user");
    }
  }

  function clearFilters() {
    setSearch("");
    setDateFrom("");
    setDateTo("");
    setTimeSlot("all");
    setTimeFrom("");
    setTimeTo("");
    setStatusFilter("All");
    setAssignedFilter("All");
  }

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();

    return enquiries.filter((item) => {
      if (q) {
        const matchesSearch =
          item.name?.toLowerCase().includes(q) ||
          item.mobile?.toLowerCase().includes(q) ||
          item.email?.toLowerCase().includes(q) ||
          item.moving_from?.toLowerCase().includes(q) ||
          item.moving_to?.toLowerCase().includes(q) ||
          item.service?.toLowerCase().includes(q);
        if (!matchesSearch) return false;
      }

      const { dateStr, time24 } = getIstParts(item.created_at);

      if (dateFrom && (dateStr === "-" || dateStr < dateFrom)) return false;
      if (dateTo && (dateStr === "-" || dateStr > dateTo)) return false;

      if (timeSlot !== "all") {
        if (!time24) return false;
        if (timeSlot === "morning" && (time24 < "06:00" || time24 >= "12:00")) return false;
        if (timeSlot === "afternoon" && (time24 < "12:00" || time24 >= "17:00")) return false;
        if (timeSlot === "evening" && (time24 < "17:00" || time24 >= "21:00")) return false;
        if (timeSlot === "night" && time24 >= "06:00" && time24 < "21:00") return false;
      }

      if (timeFrom && (!time24 || time24 < timeFrom)) return false;
      if (timeTo && (!time24 || time24 > timeTo)) return false;

      if (statusFilter !== "All") {
        if (item.status !== statusFilter) return false;
      }

      if (assignedFilter !== "All") {
        if (assignedFilter === "UNASSIGNED") {
          if (item.assigned_to) return false;
        } else if (item.assigned_to !== assignedFilter) {
          return false;
        }
      }

      return true;
    });
  }, [
    enquiries,
    search,
    dateFrom,
    dateTo,
    timeSlot,
    timeFrom,
    timeTo,
    statusFilter,
    assignedFilter,
  ]);

  const metrics = useMemo(() => {
    let booked = 0;
    let completed = 0;
    let paymentReceived = 0;
    let cancelled = 0;

    for (const item of filtered) {
      if (item.status === "Booked") booked += 1;
      else if (item.status === "Completed") completed += 1;
      else if (item.status === "Payment Received") paymentReceived += 1;
      else if (item.status === "Cancelled") cancelled += 1;
    }

    return {
      total: filtered.length,
      booked,
      completed,
      paymentReceived,
      cancelled,
    };
  }, [filtered]);

  const leadCountByUser = useMemo(() => {
    const map = new Map<string, number>();
    for (const item of enquiries) {
      if (item.assigned_to) {
        map.set(item.assigned_to, (map.get(item.assigned_to) ?? 0) + 1);
      }
    }
    return map;
  }, [enquiries]);

  if (checkingSession) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8 text-sm text-slate-300">
          Checking CRM session...
        </div>
      </main>
    );
  }

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-7 sm:p-8 shadow-xl">
          <div className="mb-5 flex justify-center">
            <LotusLogo inverted compact />
          </div>
          <h1 className="text-xl font-bold text-center text-white">CRM Sign In</h1>
          <p className="text-slate-400 text-xs text-center mt-1 mb-5">
            Sign in with your CRM email &amp; password or Admin passcode.
          </p>

          <div className="grid grid-cols-2 gap-2 rounded-lg bg-slate-950 p-1 border border-slate-800 mb-5">
            <button
              type="button"
              onClick={() => {
                setLoginMode("email");
                setError("");
              }}
              className={`rounded-md py-2 text-xs font-semibold transition ${
                loginMode === "email"
                  ? "bg-[#0052CC] text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Email Login
            </button>
            <button
              type="button"
              onClick={() => {
                setLoginMode("passcode");
                setError("");
              }}
              className={`rounded-md py-2 text-xs font-semibold transition ${
                loginMode === "passcode"
                  ? "bg-[#0052CC] text-white"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              Admin Passcode
            </button>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            {loginMode === "email" ? (
              <>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Work Email
                  </label>
                  <input
                    type="email"
                    value={loginEmail}
                    onChange={(e) => setLoginEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    className="w-full px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Password
                  </label>
                  <input
                    type="password"
                    value={loginPassword}
                    onChange={(e) => setLoginPassword(e.target.value)}
                    placeholder="Your password"
                    required
                    autoComplete="current-password"
                    className="w-full px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </>
            ) : (
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Admin Passcode
                </label>
                <input
                  type="password"
                  value={adminPasscode}
                  onChange={(e) => setAdminPasscode(e.target.value)}
                  placeholder="Enter admin passcode"
                  required
                  className="w-full px-4 py-2.5 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                />
              </div>
            )}

            {error && (
              <p role="alert" className="text-red-400 text-xs leading-relaxed">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-[#0052CC] hover:bg-[#0041A3] text-sm font-semibold transition disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Login to CRM"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
      <div className="max-w-[1440px] mx-auto space-y-6">
        {/* Clean Logo-Only Top Bar: Left Logo | Right Standalone Refresh Icon + Hamburger Menu */}
        <header className="flex items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div className="shrink-0">
            <LotusLogo inverted compact />
          </div>

          <div className="relative flex items-center gap-2 shrink-0" ref={menuRef}>
            <button
              type="button"
              onClick={() => fetchAllData()}
              disabled={loading}
              aria-label="Refresh CRM data"
              title="Refresh"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white disabled:opacity-50"
            >
              <RefreshCw
                className={`h-4 w-4 ${loading ? "animate-spin text-blue-400" : ""}`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-200 transition hover:border-slate-700 hover:bg-slate-800 hover:text-white"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>

            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 top-12 z-50 w-56 rounded-xl border border-slate-800 bg-slate-900 p-2 shadow-2xl"
              >
                {currentActor && (
                  <div className="mb-1.5 border-b border-slate-800 px-3 py-2">
                    <p className="truncate text-xs font-semibold text-white">
                      {currentActor.name}
                    </p>
                    <p className="truncate text-[11px] text-blue-300">
                      {currentActor.role}
                    </p>
                  </div>
                )}

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setActiveTab("leads");
                    setMenuOpen(false);
                  }}
                  className={`flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                    activeTab === "leads"
                      ? "bg-[#0052CC] text-white"
                      : "text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  Leads
                </button>

                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setActiveTab("users");
                    setMenuOpen(false);
                  }}
                  className={`mt-1 flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${
                    activeTab === "users"
                      ? "bg-[#0052CC] text-white"
                      : "text-slate-200 hover:bg-slate-800"
                  }`}
                >
                  User Management
                </button>

                <div className="my-1.5 border-t border-slate-800" />

                <button
                  type="button"
                  role="menuitem"
                  onClick={handleLogout}
                  className="flex w-full items-center rounded-lg px-3 py-2.5 text-left text-sm font-medium text-red-400 transition hover:bg-red-600/20"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </header>

        {usersError && (
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
            <strong>CRM Users Notice:</strong> {usersError}
          </div>
        )}

        {inviteNotice && (
          <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200">
            {inviteNotice}
          </div>
        )}

        {activeTab === "leads" ? (
          <>
            {/* Summary Metric Cards (Live from filtered data) */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5">
              <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
                <p className="text-xs font-medium text-slate-400">Total Leads</p>
                <p className="mt-1 text-2xl font-bold text-white">{metrics.total}</p>
              </div>
              <div className="rounded-xl border border-blue-500/30 bg-slate-900 p-4">
                <p className="text-xs font-medium text-blue-300">Booked</p>
                <p className="mt-1 text-2xl font-bold text-blue-300">{metrics.booked}</p>
              </div>
              <div className="rounded-xl border border-emerald-500/30 bg-slate-900 p-4">
                <p className="text-xs font-medium text-emerald-300">Completed</p>
                <p className="mt-1 text-2xl font-bold text-emerald-300">{metrics.completed}</p>
              </div>
              <div className="rounded-xl border border-cyan-500/30 bg-slate-900 p-4">
                <p className="text-xs font-medium text-cyan-300">Payment Received</p>
                <p className="mt-1 text-2xl font-bold text-cyan-300">{metrics.paymentReceived}</p>
              </div>
              <div className="rounded-xl border border-red-500/30 bg-slate-900 p-4">
                <p className="text-xs font-medium text-red-300">Cancelled</p>
                <p className="mt-1 text-2xl font-bold text-red-300">{metrics.cancelled}</p>
              </div>
            </div>

            {/* Advanced Filters Bar */}
            <div className="rounded-xl border border-slate-800 bg-slate-900 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Advanced Filters
                </h2>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs font-medium text-blue-400 hover:text-blue-300 underline"
                >
                  Reset All Filters
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-3">
                <div className="xl:col-span-2">
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Search Customer / Route
                  </label>
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Name, phone, email, city..."
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Created Date From
                  </label>
                  <input
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Created Date To
                  </label>
                  <input
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Created Time Slot (IST)
                  </label>
                  <select
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="all">All Times</option>
                    <option value="morning">Morning (06:00 - 12:00)</option>
                    <option value="afternoon">Afternoon (12:00 - 17:00)</option>
                    <option value="evening">Evening (17:00 - 21:00)</option>
                    <option value="night">Night (21:00 - 06:00)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Lead Status
                  </label>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="All">All</option>
                    {LEAD_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Assigned User
                  </label>
                  <select
                    value={assignedFilter}
                    onChange={(e) => setAssignedFilter(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="All">All Users</option>
                    <option value="UNASSIGNED">Unassigned</option>
                    {users.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <div className="flex items-center gap-2">
                  <label className="text-[11px] text-slate-400">IST Time From:</label>
                  <input
                    type="time"
                    value={timeFrom}
                    onChange={(e) => setTimeFrom(e.target.value)}
                    className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-[11px] text-slate-400">IST Time To:</label>
                  <input
                    type="time"
                    value={timeTo}
                    onChange={(e) => setTimeTo(e.target.value)}
                    className="px-2.5 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>

            {/* Leads Table */}
            <div className="overflow-x-auto bg-slate-900 border border-slate-800 rounded-xl">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/90 text-xs uppercase tracking-wider">
                    <th className="p-3.5 whitespace-nowrap">Lead Created Date</th>
                    <th className="p-3.5 whitespace-nowrap">Lead Created Time</th>
                    <th className="p-3.5">Customer</th>
                    <th className="p-3.5">Route</th>
                    <th className="p-3.5">Service</th>
                    <th className="p-3.5 whitespace-nowrap">Moving Date</th>
                    <th className="p-3.5">Message</th>
                    <th className="p-3.5">Lead Status</th>
                    <th className="p-3.5">Assigned To</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="p-8 text-center text-slate-500">
                        No customer enquiries match the current filters.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((item) => {
                      const cleanDigits = item.mobile.replace(/\D/g, "");
                      const waNum = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
                      const { dateStr, timeDisplay } = getIstParts(item.created_at);
                      const isSaving = savingLeadId === item.id;
                      const currentStatus = LEAD_STATUS_OPTIONS.includes(
                        item.status as LeadStatus
                      )
                        ? (item.status as string)
                        : "";

                      return (
                        <tr
                          key={item.id}
                          className="border-b border-slate-800/60 hover:bg-slate-800/40"
                        >
                          <td className="p-3.5 whitespace-nowrap font-mono text-xs text-slate-200">
                            {dateStr}
                          </td>
                          <td className="p-3.5 whitespace-nowrap font-mono text-xs text-blue-300">
                            {timeDisplay}
                          </td>
                          <td className="p-3.5 min-w-[180px]">
                            <div className="font-semibold text-white">{item.name}</div>
                            <div className="text-slate-300 text-xs">{item.mobile}</div>
                            <div className="text-slate-400 text-xs break-all">{item.email}</div>
                          </td>
                          <td className="p-3.5 min-w-[170px] text-xs">
                            <span className="text-slate-200">{item.moving_from}</span>
                            <span className="text-slate-500 mx-1">&rarr;</span>
                            <span className="text-slate-200">{item.moving_to}</span>
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            <span className="px-2.5 py-1 rounded-full text-xs bg-blue-500/20 text-blue-300">
                              {item.service}
                            </span>
                          </td>
                          <td className="p-3.5 whitespace-nowrap text-xs text-slate-300">
                            {item.moving_date || "Flexible"}
                          </td>
                          <td
                            className="p-3.5 text-xs text-slate-400 max-w-[180px] truncate"
                            title={item.message || ""}
                          >
                            {item.message || "-"}
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            <select
                              aria-label={`Lead status for ${item.name}`}
                              value={currentStatus}
                              disabled={isSaving}
                              onChange={(e) => {
                                const val = e.target.value as LeadStatus;
                                if (val) handleLeadUpdate(item.id, { status: val });
                              }}
                              className={`rounded-full border px-2.5 py-1 text-xs font-semibold focus:outline-none disabled:opacity-50 ${getStatusBadgeClasses(
                                item.status
                              )}`}
                            >
                              {!currentStatus && (
                                <option value="" className="bg-slate-900 text-slate-300">
                                  New (Set Status)
                                </option>
                              )}
                              {LEAD_STATUS_OPTIONS.map((st) => (
                                <option
                                  key={st}
                                  value={st}
                                  className="bg-slate-900 text-white"
                                >
                                  {st}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="p-3.5 whitespace-nowrap">
                            <select
                              aria-label={`Assign lead ${item.name}`}
                              value={item.assigned_to || ""}
                              disabled={isSaving}
                              onChange={(e) =>
                                handleLeadUpdate(item.id, {
                                  assigned_to: e.target.value ? e.target.value : null,
                                })
                              }
                              className="rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1 text-xs text-white focus:border-blue-500 focus:outline-none disabled:opacity-50"
                            >
                              <option value="">Unassigned</option>
                              {users.map((u) => (
                                <option key={u.id} value={u.id}>
                                  {u.name} {!u.has_access ? "(Inactive)" : ""}
                                </option>
                              ))}
                            </select>
                          </td>
                          <td className="p-3.5 text-right space-x-1.5 whitespace-nowrap">
                            <a
                              href={`tel:${item.mobile}`}
                              className="inline-block px-2.5 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium"
                            >
                              Call
                            </a>
                            <a
                              href={`https://wa.me/${waNum}?text=${encodeURIComponent(
                                `Hi ${item.name}, thank you for contacting Lotus Packers & Movers regarding your ${item.service} from ${item.moving_from} to ${item.moving_to}.`
                              )}`}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-block px-2.5 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-xs font-medium"
                            >
                              WhatsApp
                            </a>
                            {isAdmin && (
                              <button
                                type="button"
                                onClick={() => handleDeleteLead(item.id)}
                                className="px-2.5 py-1.5 rounded bg-red-600/20 hover:bg-red-600/40 text-red-400 text-xs font-medium"
                              >
                                Delete
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : (
          /* User Management Tab */
          <div className="grid gap-6 lg:grid-cols-12">
            {isAdmin && (
              <div className="lg:col-span-4 rounded-xl border border-slate-800 bg-slate-900 p-5 h-fit">
                <h2 className="text-lg font-bold text-white">Create CRM User</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Create a CRM account with a direct password so the user can sign in right away.
                </p>

                <form onSubmit={handleCreateUser} className="mt-4 space-y-3.5">
                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={newUserName}
                      onChange={(e) => setNewUserName(e.target.value)}
                      placeholder="e.g., Arjun Kumar"
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={newUserEmail}
                      onChange={(e) => setNewUserEmail(e.target.value)}
                      placeholder="arjun@lotuspackers.in"
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Password *
                    </label>
                    <div className="relative">
                      <input
                        type={showNewUserPassword ? "text" : "password"}
                        required
                        minLength={6}
                        value={newUserPassword}
                        onChange={(e) => setNewUserPassword(e.target.value)}
                        placeholder="Minimum 6 characters"
                        className="w-full px-3 py-2 pr-10 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowNewUserPassword((prev) => !prev)}
                        aria-label={showNewUserPassword ? "Hide password" : "Show password"}
                        className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-400 hover:text-white"
                      >
                        {showNewUserPassword ? (
                          <EyeOff className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <Eye className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-slate-300 mb-1">
                      Role *
                    </label>
                    <select
                      value={newUserRole}
                      onChange={(e) => setNewUserRole(e.target.value)}
                      className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="Admin">Admin</option>
                      <option value="Sales Executive">Sales Executive</option>
                      <option value="Coordinator">Coordinator</option>
                    </select>
                  </div>

                  <label className="flex items-center gap-2 text-xs text-slate-300 pt-1">
                    <input
                      type="checkbox"
                      checked={newUserAccess}
                      onChange={(e) => setNewUserAccess(e.target.checked)}
                      className="rounded border-slate-600 bg-slate-800"
                    />
                    Grant CRM Access
                  </label>

                  <button
                    type="submit"
                    disabled={userSubmitting}
                    className="w-full py-2.5 rounded-lg bg-[#0052CC] hover:bg-[#0041A3] text-sm font-semibold text-white transition disabled:opacity-50"
                  >
                    {userSubmitting ? "Creating User..." : "Create User"}
                  </button>
                </form>
              </div>
            )}

            <div
              className={`${
                isAdmin ? "lg:col-span-8" : "lg:col-span-12"
              } overflow-x-auto rounded-xl border border-slate-800 bg-slate-900`}
            >
              {!isAdmin && (
                <div className="border-b border-slate-800 bg-slate-900/70 px-4 py-3 text-xs text-slate-400">
                  Team directory view ({currentActor?.role}). Only Admin users can create, edit,
                  reset passwords, revoke access, or delete users.
                </div>
              )}

              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs uppercase tracking-wider text-slate-400">
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role</th>
                    <th className="p-4 text-center">Assigned Leads</th>
                    <th className="p-4 text-center">CRM Access</th>
                    {isAdmin && <th className="p-4 text-right">Actions</th>}
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 ? (
                    <tr>
                      <td
                        colSpan={isAdmin ? 6 : 5}
                        className="p-8 text-center text-slate-500"
                      >
                        No CRM users found yet.
                      </td>
                    </tr>
                  ) : (
                    users.map((u) => {
                      const isEditing = isAdmin && editingUserId === u.id;
                      const assignedCount = leadCountByUser.get(u.id) ?? 0;

                      return (
                        <tr
                          key={u.id}
                          className="border-b border-slate-800/60 hover:bg-slate-800/40"
                        >
                          <td className="p-4 font-semibold text-white">
                            {isEditing ? (
                              <input
                                type="text"
                                value={editUserName}
                                onChange={(e) => setEditUserName(e.target.value)}
                                className="w-full px-2.5 py-1 rounded bg-slate-800 border border-slate-600 text-xs text-white"
                              />
                            ) : (
                              u.name
                            )}
                          </td>
                          <td className="p-4 text-xs text-slate-300">
                            {isEditing ? (
                              <input
                                type="email"
                                value={editUserEmail}
                                onChange={(e) => setEditUserEmail(e.target.value)}
                                className="w-full px-2.5 py-1 rounded bg-slate-800 border border-slate-600 text-xs text-white"
                              />
                            ) : (
                              u.email
                            )}
                          </td>
                          <td className="p-4 text-xs">
                            {isEditing ? (
                              <select
                                value={editUserRole}
                                onChange={(e) => setEditUserRole(e.target.value)}
                                className="px-2.5 py-1 rounded bg-slate-800 border border-slate-600 text-xs text-white"
                              >
                                <option value="Admin">Admin</option>
                                <option value="Sales Executive">Sales Executive</option>
                                <option value="Coordinator">Coordinator</option>
                              </select>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full bg-blue-500/15 text-blue-300">
                                {u.role}
                              </span>
                            )}
                          </td>
                          <td className="p-4 text-center font-mono text-xs font-bold text-white">
                            {assignedCount}
                          </td>
                          <td className="p-4 text-center">
                            {isAdmin ? (
                              <button
                                type="button"
                                onClick={() =>
                                  handleUpdateUser(u.id, { has_access: !u.has_access })
                                }
                                className={`px-3 py-1 rounded-full text-xs font-semibold transition ${
                                  u.has_access
                                    ? "bg-emerald-500/20 text-emerald-300 hover:bg-emerald-500/30"
                                    : "bg-slate-700 text-slate-300 hover:bg-slate-600"
                                }`}
                              >
                                {u.has_access ? "Active" : "Revoked"}
                              </button>
                            ) : (
                              <span
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  u.has_access
                                    ? "bg-emerald-500/20 text-emerald-300"
                                    : "bg-slate-700 text-slate-300"
                                }`}
                              >
                                {u.has_access ? "Active" : "Revoked"}
                              </span>
                            )}
                          </td>
                          {isAdmin && (
                            <td className="p-4 text-right space-x-2 whitespace-nowrap">
                              {isEditing ? (
                                <div className="inline-flex flex-wrap items-center justify-end gap-2">
                                  <div className="relative">
                                    <input
                                      type={showEditUserPassword ? "text" : "password"}
                                      value={editUserPassword}
                                      onChange={(e) => setEditUserPassword(e.target.value)}
                                      placeholder="New password (optional)"
                                      className="w-44 px-2.5 py-1 pr-8 rounded bg-slate-800 border border-slate-600 text-xs text-white"
                                    />
                                    <button
                                      type="button"
                                      onClick={() => setShowEditUserPassword((prev) => !prev)}
                                      aria-label={
                                        showEditUserPassword
                                          ? "Hide new password"
                                          : "Show new password"
                                      }
                                      className="absolute inset-y-0 right-0 flex items-center px-2 text-slate-400 hover:text-white"
                                    >
                                      {showEditUserPassword ? (
                                        <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                      ) : (
                                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                                      )}
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleUpdateUser(u.id, {
                                        name: editUserName,
                                        email: editUserEmail,
                                        role: editUserRole,
                                        ...(editUserPassword.trim()
                                          ? { password: editUserPassword }
                                          : {}),
                                      })
                                    }
                                    className="px-2.5 py-1 rounded bg-[#0052CC] hover:bg-[#0041A3] text-xs font-semibold"
                                  >
                                    Save
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingUserId(null);
                                      setEditUserPassword("");
                                      setShowEditUserPassword(false);
                                    }}
                                    className="px-2.5 py-1 rounded bg-slate-700 hover:bg-slate-600 text-xs"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setEditingUserId(u.id);
                                      setEditUserName(u.name);
                                      setEditUserEmail(u.email);
                                      setEditUserRole(u.role);
                                      setEditUserPassword("");
                                      setShowEditUserPassword(false);
                                    }}
                                    className="px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium"
                                  >
                                    Edit
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteUser(u)}
                                    className="px-2.5 py-1 rounded bg-red-600/20 hover:bg-red-600/40 text-red-400 text-xs font-medium"
                                  >
                                    Delete
                                  </button>
                                </>
                              )}
                            </td>
                          )}
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
