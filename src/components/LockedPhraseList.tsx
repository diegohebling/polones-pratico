import { Link } from "@tanstack/react-router";
import { Lock } from "lucide-react";

import type { Phrase } from "@/data/phrases";
import { getPremiumCategory, maskPolish } from "@/data/premium";

/** Frases Premium para quem ainda não comprou: tema visível, polonês escondido, toque leva ao Premium. */
export function LockedPhraseList({ phrases }: { phrases: readonly Phrase[] }) {
  return (
    <ul className="grid gap-2">
      {phrases.map((p) => (
        <li key={p.id}>
          <Link
            to="/premium"
            data-testid="locked-phrase"
            aria-label={`Frase Premium bloqueada: ${p.pt} Ver o Premium`}
            className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-sun bg-card px-4 py-3 shadow-soft transition-colors hover:bg-sun-soft focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
          >
            <span className="min-w-0">
              <span className="block text-xs font-semibold tracking-wide text-gold uppercase">
                Premium · {getPremiumCategory(p.categorySlug)?.name}
              </span>
              <span className="mt-0.5 block text-sm text-foreground">{p.pt}</span>
              <span
                aria-hidden="true"
                className="mt-1 block font-display text-xl font-medium text-foreground blur-[5px] select-none"
              >
                {maskPolish(p.pl)}
              </span>
            </span>
            <GoldLock />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function GoldLock() {
  return (
    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-sun text-sun-foreground">
      <Lock className="size-4" aria-hidden="true" />
    </span>
  );
}
