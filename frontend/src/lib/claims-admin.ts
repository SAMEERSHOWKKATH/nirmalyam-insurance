import { API_BASE } from "@/lib/claims";

export const ADMIN_TOKEN_KEY = "nirmalyam_claims_admin_token";
export const ADMIN_USER_KEY = "nirmalyam_claims_admin_user";

export const CLAIM_STATUSES = [
  { value: "", label: "All statuses" },
  { value: "pending_review", label: "Pending Review" },
  { value: "in_review", label: "In Review" },
  { value: "approved", label: "Approved" },
  { value: "rejected", label: "Rejected" },
  { value: "need_documents", label: "Need Documents" },
  { value: "closed", label: "Closed" },
] as const;

export type ClaimDocument = {
  id: number;
  doc_type: string;
  doc_type_label: string;
  original_name: string;
  cloud_url: string;
  download_url: string;
  mime_type: string;
  size_bytes: number;
  uploaded_at: string;
};

export type ClaimNote = {
  id: number;
  note: string;
  author: number | null;
  author_name: string;
  created_at: string;
};

export type ClaimAssistance = {
  id: number;
  claim_id: string;
  full_name: string;
  mobile: string;
  email: string;
  address: string;
  insurance_company: string;
  policy_number: string;
  policy_type: string;
  policy_holder_name: string;
  claim_type: string;
  claim_type_label: string;
  incident_date: string;
  incident_location: string;
  description: string;
  status: string;
  status_label: string;
  ai_summary: string;
  whatsapp_sent: boolean;
  whatsapp_error: string;
  documents: ClaimDocument[];
  admin_notes: ClaimNote[];
  created_at: string;
  updated_at: string;
};

export type ClaimStats = {
  total: number;
  pending: number;
  approved: number;
  rejected: number;
  need_documents: number;
  this_month: number;
  by_status: Record<string, number>;
  by_type: Record<string, number>;
};

export function getAdminToken() {
  if (typeof window === "undefined") return "";
  return localStorage.getItem(ADMIN_TOKEN_KEY) || "";
}

export function clearAdminSession() {
  localStorage.removeItem(ADMIN_TOKEN_KEY);
  localStorage.removeItem(ADMIN_USER_KEY);
}

export async function adminFetch(path: string, init: RequestInit = {}) {
  const token = getAdminToken();
  const headers = new Headers(init.headers || {});
  if (token) headers.set("Authorization", `Bearer ${token}`);
  if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  if (res.status === 401) {
    clearAdminSession();
    if (typeof window !== "undefined") {
      window.location.href = "/claims-admin/login";
    }
  }
  return res;
}
