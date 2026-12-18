import { useSyncExternalStore } from "react";

const KEY = "polones-pratico:favoritos";
const EMPTY: readonly string[] = [];
let cache: readonly string[] | null = null;
const listeners = new Set<() => void>();

function read(): readonly string[] {
  if (cache) return cache;
  try {
    const parsed: unknown = JSON.parse(window.localStorage.getItem(KEY) ?? "[]");
    cache = Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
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

/** Marca ou desmarca; devolve true quando a frase passou a ser favorita. */
export function toggleFavorite(id: string): boolean {
  const current = read();
  const adding = !current.includes(id);
  cache = adding ? [...current, id] : current.filter((v) => v !== id);
  try {
    window.localStorage.setItem(KEY, JSON.stringify(cache));
  } catch {
    // navegador sem armazenamento: o favorito vale só até fechar a página
  }
  listeners.forEach((l) => l());
  return adding;
}

export function useFavorites(): readonly string[] {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
