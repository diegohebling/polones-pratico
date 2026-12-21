import { useSyncExternalStore } from "react";

const KEY = "polones-pratico:recentes";
export const MAX_RECENTS = 8;
const EMPTY: readonly string[] = [];
let cache: readonly string[] | null = null;
const listeners = new Set<() => void>();

/** Ids das últimas frases abertas ou ouvidas neste navegador, da mais recente para a mais antiga. */
export function readRecents(): readonly string[] {
  if (cache) return cache;
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed)
      ? parsed.filter((v): v is string => typeof v === "string").slice(0, MAX_RECENTS)
      : [];
  } catch {
    cache = [];
  }
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) {
      cache = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

/** Põe a frase no topo dos recentes, sem repetir, guardando no máximo MAX_RECENTS. */
export function addRecent(id: string) {
  const current = readRecents();
  if (current[0] === id) return;
  cache = [id, ...current.filter((v) => v !== id)].slice(0, MAX_RECENTS);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // navegador sem armazenamento: os recentes valem só até fechar a página
  }
  listeners.forEach((l) => l());
}

export function useRecents(): readonly string[] {
  return useSyncExternalStore(subscribe, readRecents, () => EMPTY);
}
