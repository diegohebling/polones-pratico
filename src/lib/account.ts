import { useSyncExternalStore } from "react";

export interface Account {
  email: string;
  premium: boolean;
}

let account: Account | null = null;
let loaded = false;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((l) => l());
}

export function getAccount(): Account | null {
  return account;
}

export async function refreshAccount(): Promise<Account | null> {
  try {
    const res = await fetch("/api/auth/me", { credentials: "same-origin" });
    const data = (await res.json()) as { user: Account | null };
    account = data.user;
  } catch {
    account = null;
  }
  loaded = true;
  emit();
  return account;
}

async function post(action: string, body: Record<string, unknown>) {
  const res = await fetch(`/api/auth/${action}`, {
    method: "POST",
    credentials: "same-origin",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = (await res.json().catch(() => ({}))) as { error?: unknown; user?: Account; recoveryCode?: string; claimed?: boolean };
  if (!res.ok) throw new Error(typeof data.error === "string" ? data.error : "erro");
  if (data.user) {
    account = data.user as Account;
    loaded = true;
    emit();
  }
  return data;
}

export const register = (email: string, password: string) => post("register", { email, password });
export const login = (email: string, password: string) => post("login", { email, password });
export const resetPassword = (email: string, recoveryCode: string, password: string) =>
  post("reset", { email, recoveryCode, password });
export const claimPremium = () => post("claim-premium", {});

export async function logout() {
  await post("logout", {}).catch(() => undefined);
  account = null;
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!loaded && typeof window !== "undefined") void refreshAccount();
  return () => listeners.delete(listener);
}

export function useAccount(): Account | null {
  return useSyncExternalStore(subscribe, getAccount, () => null);
}
