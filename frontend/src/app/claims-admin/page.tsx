"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Download,
  FileText,
  LogOut,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  X,
} from "lucide-react";
import {
  ADMIN_USER_KEY,
  CLAIM_STATUSES,
  ClaimAssistance,
  ClaimStats,
  adminFetch,
  clearAdminSession,
  getAdminToken,
} from "@/lib/claims-admin";

function statusColor(status: string) {
  switch (status) {
    case "pending_review":
      return "bg-amber-100 text-amber-800";
    case "in_review":
      return "bg-sky-100 text-sky-800";
    case "approved":
      return "bg-emerald-100 text-emerald-800";
    case "rejected":
      return "bg-red-100 text-red-800";
    case "need_documents":
      return "bg-orange-100 text-orange-800";
    case "closed":
      return "bg-slate-100 text-slate-700";
    default:
      return "bg-slate-100 text-slate-700";
  }
}

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return iso;
  }
}

export default function ClaimsAdminPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [claims, setClaims] = useState<ClaimAssistance[]>([]);
  const [stats, setStats] = useState<ClaimStats | null>(null);
  const [selected, setSelected] = useState<ClaimAssistance | null>(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [note, setNote] = useState("");
  const [notifyMsg, setNotifyMsg] = useState("");
  const [busy, setBusy] = useState("");
  const [toast, setToast] = useState("");
  const [adminName, setAdminName] = useState("Admin");

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 3500);
  };

  useEffect(() => {
    const token = getAdminToken();
    if (!token) {
      router.replace("/claims-admin/login");
      return;
    }
    try {
      const raw = localStorage.getItem(ADMIN_USER_KEY);
      if (raw) {
        const u = JSON.parse(raw);
        setAdminName(u.full_name || u.username || u.email || "Admin");
      }
    } catch {
      /* ignore */
    }
    setReady(true);
  }, [router]);

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (statusFilter) params.set("status", statusFilter);
      const [listRes, statsRes] = await Promise.all([
        adminFetch(`/insurance/claim-assistance/?${params.toString()}`),
        adminFetch("/insurance/claim-assistance/stats/"),
      ]);
      if (!listRes.ok) throw new Error("Failed to load claims");
      const listData = await listRes.json();
      const rows = Array.isArray(listData) ? listData : listData.results || [];
      setClaims(rows);
      if (statsRes.ok) setStats(await statsRes.json());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Load failed");
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter]);

  useEffect(() => {
    if (!ready) return;
    void load();
  }, [ready, load]);

  const refreshSelected = async (id: number) => {
    const res = await adminFetch(`/insurance/claim-assistance/${id}/`);
    if (!res.ok) return;
    const data = (await res.json()) as ClaimAssistance;
    setSelected(data);
    setClaims((prev) => prev.map((c) => (c.id === id ? data : c)));
  };

  const updateStatus = async (status: string) => {
    if (!selected) return;
    setBusy("status");
    try {
      const res = await adminFetch(`/insurance/claim-assistance/${selected.id}/`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      });
      if (!res.ok) throw new Error("Could not update status");
      await refreshSelected(selected.id);
      showToast("Status updated");
      void load();
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Update failed");
    } finally {
      setBusy("");
    }
  };

  const addNote = async () => {
    if (!selected || !note.trim()) return;
    setBusy("note");
    try {
      const res = await adminFetch(`/insurance/claim-assistance/${selected.id}/notes/`, {
        method: "POST",
        body: JSON.stringify({ note: note.trim() }),
      });
      if (!res.ok) throw new Error("Could not add note");
      setNote("");
      await refreshSelected(selected.id);
      showToast("Note saved");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Note failed");
    } finally {
      setBusy("");
    }
  };

  const sendWhatsApp = async (target: "admin" | "customer") => {
    if (!selected) return;
    setBusy(`wa-${target}`);
    try {
      const res = await adminFetch(`/insurance/claim-assistance/${selected.id}/notify_whatsapp/`, {
        method: "POST",
        body: JSON.stringify({
          target,
          message: notifyMsg.trim() || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.detail || data.error || "WhatsApp send failed");
      if (data.whatsapp_url) {
        window.open(data.whatsapp_url, "_blank", "noopener,noreferrer");
      }
      if (data.api_sent) {
        showToast(
          target === "customer"
            ? "WhatsApp API sent to customer"
            : "WhatsApp API sent to admin inbox"
        );
      } else {
        showToast("WhatsApp opened with full claim details — tap Send");
      }
      await refreshSelected(selected.id);
    } catch (err) {
      showToast(err instanceof Error ? err.message : "WhatsApp failed");
    } finally {
      setBusy("");
    }
  };

  const sendEmail = async () => {
    if (!selected) return;
    setBusy("email");
    try {
      const res = await adminFetch(`/insurance/claim-assistance/${selected.id}/notify_email/`, {
        method: "POST",
        body: JSON.stringify({ message: notifyMsg.trim() || undefined }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || "Email send failed");
      showToast("Email sent to customer");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Email failed");
    } finally {
      setBusy("");
    }
  };

  const exportExcel = async () => {
    setBusy("excel");
    try {
      const res = await adminFetch("/insurance/claim-assistance/export_excel/");
      if (!res.ok) throw new Error("Export failed");
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "claim-assistance.xlsx";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Excel downloaded");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Export failed");
    } finally {
      setBusy("");
    }
  };

  const exportPdf = async () => {
    if (!selected) return;
    setBusy("pdf");
    try {
      const res = await adminFetch(`/insurance/claim-assistance/${selected.id}/export_pdf/`);
      if (!res.ok) throw new Error("PDF export failed");
      const html = await res.text();
      const w = window.open("", "_blank");
      if (w) {
        w.document.write(html);
        w.document.close();
        w.focus();
        setTimeout(() => w.print(), 400);
      }
      showToast("Opened printable claim sheet");
    } catch (err) {
      showToast(err instanceof Error ? err.message : "Export failed");
    } finally {
      setBusy("");
    }
  };

  const logout = () => {
    clearAdminSession();
    router.push("/claims-admin/login");
  };

  const filteredHint = useMemo(() => {
    if (loading) return "Loading…";
    return `${claims.length} claim${claims.length === 1 ? "" : "s"}`;
  }, [claims.length, loading]);

  if (!ready) {
    return (
      <main className="flex min-h-[100svh] items-center justify-center bg-slate-50 text-sm text-muted">
        Checking session…
      </main>
    );
  }

  return (
    <main className="min-h-[100svh] bg-slate-50">
      <header className="sticky top-0 z-40 border-b border-border bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Nirmalyam Insurance
            </p>
            <h1 className="font-display text-lg font-bold text-primary sm:text-xl">
              Claims Admin Dashboard
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="hidden text-sm text-muted sm:inline">{adminName}</span>
            <button
              type="button"
              onClick={() => void load()}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              Refresh
            </button>
            <button
              type="button"
              onClick={() => void exportExcel()}
              disabled={busy === "excel"}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-60"
            >
              <Download className="h-3.5 w-3.5" />
              Export Excel
            </button>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm font-medium hover:bg-slate-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
        {stats && (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { label: "Total", value: stats.total, color: "text-primary" },
              { label: "Pending", value: stats.pending, color: "text-amber-600" },
              { label: "Approved", value: stats.approved, color: "text-emerald-600" },
              { label: "Need docs", value: stats.need_documents, color: "text-orange-600" },
              { label: "This month", value: stats.this_month, color: "text-sky-600" },
            ].map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-border bg-white p-4 shadow-sm"
              >
                <p className="text-xs font-medium uppercase tracking-wide text-muted">{s.label}</p>
                <p className={`font-display mt-1 text-2xl font-bold ${s.color}`}>{s.value}</p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-border bg-white p-4 shadow-sm sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && void load()}
              placeholder="Search Claim ID, name, or policy number"
              className="w-full rounded-xl border border-border py-2.5 pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-secondary"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-border px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-secondary"
          >
            {CLAIM_STATUSES.map((s) => (
              <option key={s.value || "all"} value={s.value}>
                {s.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => void load()}
            className="rounded-full bg-secondary px-5 py-2.5 text-sm font-semibold text-white"
          >
            Search
          </button>
          <p className="text-xs text-muted sm:ml-auto">{filteredHint}</p>
        </div>

        {error && (
          <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <div className="mt-4 overflow-hidden rounded-2xl border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3 font-semibold">Claim ID</th>
                  <th className="px-4 py-3 font-semibold">Customer</th>
                  <th className="px-4 py-3 font-semibold">Policy</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Submitted</th>
                </tr>
              </thead>
              <tbody>
                {loading && (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-muted">
                      Loading claims…
                    </td>
                  </tr>
                )}
                {!loading && claims.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-4 py-10 text-center text-muted">
                      No claim assistance requests found.
                      {statusFilter ? " Try clearing the status filter." : ""}
                    </td>
                  </tr>
                )}
                {claims.map((c) => (
                  <tr
                    key={c.id}
                    onClick={() => setSelected(c)}
                    className="cursor-pointer border-t border-border transition hover:bg-slate-50"
                  >
                    <td className="px-4 py-3 font-semibold text-primary">{c.claim_id}</td>
                    <td className="px-4 py-3">
                      <div className="font-medium">{c.full_name}</div>
                      <div className="text-xs text-muted">{c.mobile}</div>
                    </td>
                    <td className="px-4 py-3">
                      <div>{c.policy_number}</div>
                      <div className="text-xs text-muted">{c.insurance_company}</div>
                    </td>
                    <td className="px-4 py-3">{c.claim_type_label}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColor(c.status)}`}
                      >
                        {c.status_label}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-muted">{formatDate(c.created_at)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-muted">
          <Link href="/" className="underline">
            Back to website
          </Link>
        </p>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm">
          <div className="flex h-full w-full max-w-xl flex-col overflow-hidden bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-border px-5 py-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                  Claim detail
                </p>
                <h2 className="font-display text-xl font-bold text-primary">{selected.claim_id}</h2>
                <span
                  className={`mt-2 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${statusColor(selected.status)}`}
                >
                  {selected.status_label}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="rounded-full p-2 hover:bg-slate-100"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
              <section>
                <h3 className="text-sm font-semibold text-foreground">Customer</h3>
                <p className="mt-1 text-sm">{selected.full_name}</p>
                <p className="text-sm text-muted">{selected.email}</p>
                <p className="text-sm text-muted">{selected.address}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <a
                    href={`tel:+91${selected.mobile}`}
                    className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold"
                  >
                    <Phone className="h-3.5 w-3.5" /> Call
                  </a>
                  <a
                    href={`https://wa.me/91${selected.mobile}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    <MessageCircle className="h-3.5 w-3.5" /> WhatsApp chat
                  </a>
                  <a
                    href={`mailto:${selected.email}`}
                    className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs font-semibold"
                  >
                    <Mail className="h-3.5 w-3.5" /> Email
                  </a>
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold">Policy</h3>
                <dl className="mt-1 grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <dt className="text-xs text-muted">Company</dt>
                    <dd>{selected.insurance_company}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Policy No</dt>
                    <dd>{selected.policy_number}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Type</dt>
                    <dd>{selected.policy_type}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-muted">Holder</dt>
                    <dd>{selected.policy_holder_name}</dd>
                  </div>
                </dl>
              </section>

              <section>
                <h3 className="text-sm font-semibold">Claim</h3>
                <dl className="mt-1 space-y-1 text-sm">
                  <p>
                    <span className="text-muted">Type:</span> {selected.claim_type_label}
                  </p>
                  <p>
                    <span className="text-muted">Incident:</span> {selected.incident_date} @{" "}
                    {selected.incident_location}
                  </p>
                  <p className="whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-sm">
                    {selected.description}
                  </p>
                </dl>
              </section>

              <section>
                <h3 className="mb-2 text-sm font-semibold">Documents</h3>
                <ul className="space-y-2">
                  {selected.documents?.length ? (
                    selected.documents.map((d) => (
                      <li
                        key={d.id}
                        className="flex items-center justify-between gap-2 rounded-xl border border-border px-3 py-2 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium">{d.original_name}</p>
                          <p className="text-xs text-muted">{d.doc_type_label}</p>
                        </div>
                        <a
                          href={d.download_url || d.cloud_url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-semibold text-primary"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          Open
                        </a>
                      </li>
                    ))
                  ) : (
                    <p className="text-sm text-muted">No documents uploaded.</p>
                  )}
                </ul>
              </section>

              {selected.ai_summary && (
                <section>
                  <h3 className="text-sm font-semibold">AI summary</h3>
                  <pre className="mt-1 whitespace-pre-wrap rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                    {selected.ai_summary}
                  </pre>
                </section>
              )}

              <section>
                <h3 className="text-sm font-semibold">Update status</h3>
                <div className="mt-2 flex flex-wrap gap-2">
                  {CLAIM_STATUSES.filter((s) => s.value).map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      disabled={busy === "status" || selected.status === s.value}
                      onClick={() => void updateStatus(s.value)}
                      className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold disabled:opacity-40 hover:bg-slate-50"
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="text-sm font-semibold">Internal notes</h3>
                <div className="mt-2 space-y-2">
                  {selected.admin_notes?.map((n) => (
                    <div key={n.id} className="rounded-xl bg-slate-50 px-3 py-2 text-sm">
                      <p>{n.note}</p>
                      <p className="mt-1 text-xs text-muted">
                        {n.author_name} · {formatDate(n.created_at)}
                      </p>
                    </div>
                  ))}
                </div>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  placeholder="Add an internal note…"
                  className="mt-2 w-full rounded-xl border border-border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-secondary"
                />
                <button
                  type="button"
                  onClick={() => void addNote()}
                  disabled={busy === "note" || !note.trim()}
                  className="mt-2 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-white disabled:opacity-50"
                >
                  Save note
                </button>
              </section>

              <section>
                <h3 className="text-sm font-semibold">Notify customer / admin</h3>
                <textarea
                  value={notifyMsg}
                  onChange={(e) => setNotifyMsg(e.target.value)}
                  rows={3}
                  placeholder="Optional custom message (leave blank for default summary)"
                  className="mt-2 w-full rounded-xl border border-border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-secondary"
                />
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => void sendWhatsApp("admin")}
                    disabled={!!busy}
                    className="rounded-full bg-[#25D366] px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"
                  >
                    Send full details to my WhatsApp
                  </button>
                  <button
                    type="button"
                    onClick={() => void sendWhatsApp("customer")}
                    disabled={!!busy}
                    className="rounded-full border border-[#25D366] px-3 py-1.5 text-xs font-semibold text-[#128C7E] disabled:opacity-50"
                  >
                    WhatsApp customer
                  </button>
                  <button
                    type="button"
                    onClick={() => void sendEmail()}
                    disabled={!!busy}
                    className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                  >
                    Email customer
                  </button>
                  <button
                    type="button"
                    onClick={() => void exportPdf()}
                    disabled={busy === "pdf"}
                    className="rounded-full border border-border px-3 py-1.5 text-xs font-semibold disabled:opacity-50"
                  >
                    Export / Print PDF
                  </button>
                </div>
                <p className="mt-2 text-xs text-muted">
                  Opens WhatsApp with Claim ID, customer, policy, incident, and document links
                  to +91 62381 55582. Tap Send in WhatsApp to deliver.
                  {!selected.whatsapp_sent && (
                    <span className="mt-1 block text-emerald-700">
                      Tip: use “Send full details to my WhatsApp” — no Twilio setup needed.
                    </span>
                  )}
                </p>
                {selected.whatsapp_error &&
                  !selected.whatsapp_error.toLowerCase().includes("share link") &&
                  !selected.whatsapp_error.toLowerCase().includes("not configured") && (
                    <p className="mt-2 text-xs text-amber-700">
                      WhatsApp API note: {selected.whatsapp_error}
                    </p>
                  )}
                {selected.whatsapp_sent && (
                  <p className="mt-2 text-xs text-emerald-700">
                    WhatsApp details ready (share link or API).
                  </p>
                )}
              </section>
            </div>

            <div className="border-t border-border px-5 py-3 text-xs text-muted">
              Submitted {formatDate(selected.created_at)}
              {selected.whatsapp_sent && (
                <span className="ml-2 inline-flex items-center gap-1 text-emerald-600">
                  <CheckCircle2 className="h-3.5 w-3.5" /> WhatsApp ready
                </span>
              )}
            </div>
          </div>
        </div>
      )}

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white shadow-lg">
          {toast}
        </div>
      )}
    </main>
  );
}
