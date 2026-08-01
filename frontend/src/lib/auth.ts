const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

const ACCESS_KEY = "nirmalyam_access";
const REFRESH_KEY = "nirmalyam_refresh";
const USER_KEY = "nirmalyam_user";

export type AuthUser = {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone?: string;
  role: string;
  avatar_url?: string;
};

export function getAccessToken() {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACCESS_KEY);
}

export function getStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  const raw = localStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function setSession(access: string, refresh: string, user: AuthUser) {
  localStorage.setItem(ACCESS_KEY, access);
  localStorage.setItem(REFRESH_KEY, refresh);
  localStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem(ACCESS_KEY);
  localStorage.removeItem(REFRESH_KEY);
  localStorage.removeItem(USER_KEY);
}

function apiUnreachableMessage(err: unknown) {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg === "Failed to fetch" || msg === "fetch failed" || msg.includes("NetworkError")) {
    return "Backend API is not running at http://127.0.0.1:8000. Start it with: python manage.py runserver";
  }
  return msg;
}

export async function loginWithPassword(usernameOrEmail: string, password: string) {
  let res: Response;
  try {
    res = await fetch(`${API_URL.replace(/\/api$/, "")}/api/auth/token/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username: usernameOrEmail, password }),
    });
  } catch (err) {
    throw new Error(apiUnreachableMessage(err));
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.detail || "Invalid email or password");
  }

  const meRes = await fetch(`${API_URL}/accounts/me/`, {
    headers: { Authorization: `Bearer ${data.access}` },
  });
  const user = await meRes.json();
  if (!meRes.ok) throw new Error("Could not load profile");

  setSession(data.access, data.refresh, user);
  return user as AuthUser;
}

export async function registerUser(payload: {
  name: string;
  email: string;
  phone: string;
  password: string;
}) {
  const [first_name, ...rest] = payload.name.trim().split(/\s+/);
  const last_name = rest.join(" ");
  const username = payload.email.split("@")[0].slice(0, 40);

  let res: Response;
  try {
    res = await fetch(`${API_URL}/accounts/register/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        email: payload.email,
        password: payload.password,
        first_name,
        last_name,
        phone: payload.phone,
      }),
    });
  } catch (err) {
    throw new Error(apiUnreachableMessage(err));
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg =
      data.email?.[0] ||
      data.username?.[0] ||
      data.password?.[0] ||
      data.detail ||
      "Registration failed";
    throw new Error(msg);
  }
  return loginWithPassword(payload.email, payload.password);
}

export async function loginWithGoogle(credential: string) {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/accounts/google/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ credential }),
    });
  } catch (err) {
    throw new Error(apiUnreachableMessage(err));
  }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const msg =
      (Array.isArray(data.credential) && data.credential[0]) ||
      (Array.isArray(data.non_field_errors) && data.non_field_errors[0]) ||
      data.detail ||
      "Google sign-in failed";
    throw new Error(msg);
  }
  setSession(data.access, data.refresh, data.user);
  return data.user as AuthUser;
}
