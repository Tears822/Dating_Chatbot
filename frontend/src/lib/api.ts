/**
 * Frontend API base resolution:
 * 1) NEXT_PUBLIC_API_URL at build time (preferred)
 * 2) Browser same-origin fallback (no localhost hardcode)
 *
 * Note: Next.js frontend env vars must exist in frontend/.env.local
 * (or be injected at build/deploy time), not only in repo root .env.
 */
function getApiBase(): string {
  const fromEnv = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (fromEnv) return fromEnv.replace(/\/+$/, "");
  if (typeof window !== "undefined" && window.location?.origin) {
    return window.location.origin;
  }
  return "";
}

export interface UserPreferences {
  gender?: "male" | "female";
  personalityStyle?: "soft" | "funny" | "dominant" | "caring" | "playful";
}

export interface StoredCharacter {
  id: string;
  name: string;
  gender: "male" | "female";
  image: string;
}

const CHARACTER_KEY = "ai-companion-character";

export function getStoredCharacter(): StoredCharacter | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(CHARACTER_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as StoredCharacter;
    return parsed?.id && parsed?.name && parsed?.gender && parsed?.image ? parsed : null;
  } catch {
    return null;
  }
}

export function setStoredCharacter(c: StoredCharacter): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(CHARACTER_KEY, JSON.stringify(c));
}

export interface StreamChatOptions {
  message: string;
  userId?: string;
  preferences?: UserPreferences;
  onChunk?: (text: string) => void;
  onDone?: (fullText: string, userIdFromServer?: string) => void;
  onError?: (err: Error) => void;
}

export async function streamChat({
  message,
  userId,
  preferences,
  onChunk,
  onDone,
  onError,
}: StreamChatOptions): Promise<{ fullText: string; userId?: string }> {
  let fullText = "";
  try {
    const res = await fetch(`${getApiBase()}/api/chat/stream`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        userId: userId || undefined,
        preferences: preferences || undefined,
      }),
    });

    if (!res.ok) {
      const errBody = await res.text();
      throw new Error(res.status === 400 ? errBody || "Invalid request" : "Stream failed");
    }

    const userIdFromServer = res.headers.get("X-User-Id") ?? undefined;
    const reader = res.body?.getReader();
    if (!reader) throw new Error("No response body");

    const decoder = new TextDecoder();
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      const text = decoder.decode(value, { stream: true });
      fullText += text;
      onChunk?.(text);
    }
    onDone?.(fullText, userIdFromServer);
    return { fullText, userId: userIdFromServer };
  } catch (err) {
    const error = err instanceof Error ? err : new Error(String(err));
    onError?.(error);
    throw error;
  }
}

export function getStoredUserId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem("ai-companion-user-id");
}

export function setStoredUserId(id: string): void {
  if (typeof window === "undefined") return;
  localStorage.setItem("ai-companion-user-id", id);
}

const PREFERENCES_KEY = "ai-companion-preferences";

export function getStoredPreferences(): UserPreferences | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(PREFERENCES_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as UserPreferences;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch {
    return null;
  }
}

export function setStoredPreferences(prefs: UserPreferences): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PREFERENCES_KEY, JSON.stringify(prefs));
}

export interface ProactiveResult {
  message: string;
  sent: boolean;
}

export async function checkProactive(userId: string | null): Promise<ProactiveResult> {
  const res = await fetch(`${getApiBase()}/api/chat/proactive`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId: userId || undefined }),
  });
  if (!res.ok) throw new Error("Proactive check failed");
  return res.json() as Promise<ProactiveResult>;
}
