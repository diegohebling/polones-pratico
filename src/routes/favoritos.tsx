import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart } from "lucide-react";

import { PhraseList } from "@/components/PhraseList";
import { allPhrases } from "@/data/phrases";
import { premiumPhrases } from "@/data/premium";
import { useFavorites } from "@/lib/favorites";
import { usePremium } from "@/lib/premium";

const description = "Suas frases em polonês favoritas, salvas neste navegador para abrir rápido.";

export const Route = createFileRoute("/favoritos")({
  head: () => ({
    meta: [
      { title: "Favoritos — Polonês Prático" },
      { name: "description", content: description },
      { property: "og:title", content: "Favoritos — Polonês Prático" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const favorites = useFavorites();
  const premium = usePremium();
  const pool = premium ? [...allPhrases, ...premiumPhrases] : allPhrases;
  const phrases = pool.filter((p) => favorites.includes(p.id));

  return (
    <main className="mx-auto max-w-3xl px-4 pt-8">
      <h1 className="font-display text-3xl font-semibold">Favoritos</h1>
      <p className="mt-1 mb-6 text-sm text-muted-foreground">
        Salvos neste navegador, sem precisar de conta.
      </p>
      {phrases.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-8 text-center">
          <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-sun-soft text-sun-foreground">
            <Heart className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-4 font-medium">Nenhuma frase favorita ainda</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Toque em “Favoritar” em qualquer frase para guardar aqui.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Ver categorias
          </Link>
        </div>
      ) : (
        <PhraseList phrases={phrases} showCategory />
      )}
    </main>
  );
}
