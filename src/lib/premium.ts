import { useSyncExternalStore } from "react";

import { useAccount } from "./account";

/** Link de pagamento da Stripe (29 zł, pagamento único). Todo botão de compra aponta para cá. */
export const PREMIUM_BUY_URL = "https://buy.stripe.com/dRmaEX4i833N0PygPJ6Na00";

const KEY = "polones-pratico:premium";
const listeners = new Set<() => void>();

/** A marca fica só neste aparelho; não há conferência do pagamento em servidor. */
export function isPremiumActive(): boolean {
  try {
    return window.localStorage.getItem(KEY) === "ativo";
  } catch {
    return false;
  }
}

/** Devolve false quando o navegador não deixa guardar nada (ex.: modo privado restrito). */
export function activatePremium(): boolean {
  try {
    window.localStorage.setItem(KEY, "ativo");
  } catch {
    return false;
  }
  listeners.forEach((l) => l());
  return true;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY || e.key === null) listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function usePremium(): boolean {
  const local = useSyncExternalStore(subscribe, isPremiumActive, () => false);
  const account = useAccount();
  // Premium da conta (qualquer aparelho) ou desbloqueio local de quem já comprou.
  return local || account?.premium === true;
}

const noop = () => () => {};

/** false no servidor e na primeira pintura; true depois que o navegador assumiu a página. */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
