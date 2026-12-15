"use client";

import { useState } from "react";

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
  created_at?: string;
}

export default function AdminDashboardPage() {
  const [password, setPassword] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function fetchEnquiries(passToUse = password) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/admin/enquiries", {
        headers: { "x-admin-password": passToUse },
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed");
        setAuthenticated(false);
      } else {
        setEnquiries(data.enquiries || []);
        setAuthenticated(true);
      }
    } catch {
      setError("Network error while fetching enquiries");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this customer enquiry permanently?")) return;
    const res = await fetch("/api/admin/enquiries", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        "x-admin-password": password,
      },
      body: JSON.stringify({ id }),
    });
    if (res.ok) {
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
    } else {
      alert("Failed to delete enquiry");
    }
  }

  const filtered = enquiries.filter((item) => {
    const q = search.toLowerCase();
    return (
      item.name?.toLowerCase().includes(q) ||
      item.mobile?.toLowerCase().includes(q) ||
      item.email?.toLowerCase().includes(q) ||
      item.moving_from?.toLowerCase().includes(q) ||
      item.moving_to?.toLowerCase().includes(q) ||
      item.service?.toLowerCase().includes(q)
    );
  });

  if (!authenticated) {
    return (
      <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-xl">
          <h1 className="text-2xl font-bold mb-2">Lotus Packers Admin</h1>
          <p className="text-slate-400 text-sm mb-6">
            Enter your admin password to view and manage customer enquiries.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchEnquiries();
            }}
            className="space-y-4"
          >
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin Password"
              required
              className="w-full px-4 py-3 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-red-500"
            />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-red-600 hover:bg-red-700 font-semibold transition disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Login to Dashboard"}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold">Customer Enquiries</h1>
            <p className="text-slate-400 text-sm">
              Total Leads: <span className="text-white font-semibold">{enquiries.length}</span>
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name, phone, city..."
              className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-sm focus:outline-none focus:border-red-500"
            />
            <button
              onClick={() => fetchEnquiries()}
              className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sm font-medium"
            >
              Refresh
            </button>
            <button
              onClick={() => {
                setAuthenticated(false);
                setPassword("");
              }}
              className="px-4 py-2 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/30 text-sm font-medium"
            >
              Logout
            </button>
          </div>
        </div>

        <div className="overflow-x-auto bg-slate-900 border border-slate-800 rounded-xl">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 bg-slate-900/80">
                <th className="p-4">Customer</th>
                <th className="p-4">Route</th>
                <th className="p-4">Service</th>
                <th className="p-4">Moving Date</th>
                <th className="p-4">Message</th>
                <th className="p-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    No customer enquiries found.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => {
                  const cleanDigits = item.mobile.replace(/\D/g, "");
                  const waNum = cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits;
                  return (
                    <tr key={item.id} className="border-b border-slate-800/60 hover:bg-slate-800/40">
                      <td className="p-4">
                        <div className="font-semibold text-white">{item.name}</div>
                        <div className="text-slate-300">{item.mobile}</div>
                        <div className="text-slate-400 text-xs">{item.email}</div>
                      </td>
                      <td className="p-4">
                        <span className="text-slate-200">{item.moving_from}</span>
                        <span className="text-slate-500 mx-1">→</span>
                        <span className="text-slate-200">{item.moving_to}</span>
                      </td>
                      <td className="p-4">
                        <span className="px-2.5 py-1 rounded-full text-xs bg-blue-500/20 text-blue-300">
                          {item.service}
                        </span>
                      </td>
                      <td className="p-4 text-slate-300">{item.moving_date || "Flexible"}</td>
                      <td className="p-4 text-slate-400 max-w-xs truncate">{item.message || "-"}</td>
                      <td className="p-4 text-right space-x-2 whitespace-nowrap">
                        <a
                          href={`tel:${item.mobile}`}
                          className="inline-block px-3 py-1.5 rounded bg-slate-800 hover:bg-slate-700 text-xs font-medium"
                        >
                          Call
                        </a>
                        <a
                          href={`https://wa.me/${waNum}?text=${encodeURIComponent(
                            `Hi ${item.name}, thank you for contacting Lotus Packers & Movers regarding your ${item.service} from ${item.moving_from} to ${item.moving_to}.`
                          )}`}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-block px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-xs font-medium"
                        >
                          WhatsApp
                        </a>
                        <button
                          onClick={() => handleDelete(item.id)}
                          className="px-3 py-1.5 rounded bg-red-600/20 hover:bg-red-600/40 text-red-400 text-xs font-medium"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
