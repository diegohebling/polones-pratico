import { createFileRoute, Link } from "@tanstack/react-router";
import { Crown, Lock } from "lucide-react";

import { DialogueCard } from "@/components/DialogueCard";
import { PhraseList } from "@/components/PhraseList";
import { premiumCategories, premiumDialogues, premiumPhrases } from "@/data/premium";
import { useHydrated, usePremium } from "@/lib/premium";

const description =
  "Conteúdo Premium do Polonês Prático: frases extras para banco, correios, escola e celular, e diálogos prontos.";

export const Route = createFileRoute("/premium-conteudo")({
  head: () => ({
    meta: [
      { title: "Conteúdo Premium — Polonês Prático" },
      { name: "description", content: description },
      { property: "og:title", content: "Conteúdo Premium — Polonês Prático" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PremiumContentPage,
});

const chipClass =
  "inline-flex h-9 items-center rounded-full border border-border bg-card px-3.5 text-sm font-medium text-secondary-foreground transition-colors hover:border-leaf";

function PremiumContentPage() {
  const hydrated = useHydrated();
  const active = usePremium();

  if (!hydrated) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-8">
        <div className="h-64 animate-pulse rounded-2xl bg-muted" />
      </main>
    );
  }

  if (!active) {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-8">
        <div className="rounded-3xl border border-dashed border-border p-8 text-center">
          <span className="mx-auto inline-flex size-12 items-center justify-center rounded-full bg-sun-soft text-sun-foreground">
            <Lock className="size-5" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-2xl font-semibold">Conteúdo Premium</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            O Premium não está ativo neste aparelho. São {premiumPhrases.length} frases extras e{" "}
            {premiumDialogues.length} diálogos por 29 zł, pagamento único.
          </p>
          <Link
            to="/premium"
            className="mt-5 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            Ver o Premium
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 pt-8">
      <span className="inline-flex items-center gap-2 rounded-full bg-sun px-3 py-1 text-xs font-semibold text-sun-foreground">
        <Crown className="size-3.5" aria-hidden="true" />
        Premium ativo neste aparelho
      </span>
      <h1 className="mt-3 font-display text-3xl font-semibold">Conteúdo Premium</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        {premiumPhrases.length} frases extras e {premiumDialogues.length} diálogos. Toque na frase
        para abrir em tela cheia.
      </p>

      <nav aria-label="Seções do Premium" className="mt-5 flex flex-wrap gap-2">
        {premiumCategories.map((c) => (
          <a key={c.slug} href={`#${c.slug}`} className={chipClass}>
            {c.name}
          </a>
        ))}
        <a href="#dialogos" className={chipClass}>
          Diálogos
        </a>
        <Link to="/videos" className={chipClass}>
          Vídeos
        </Link>
      </nav>

      {premiumCategories.map((c) => (
        <section key={c.slug} id={c.slug} className="mt-10 scroll-mt-20">
          <h2 className="font-display text-2xl font-semibold">{c.name}</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            {c.description} · {c.phrases.length} frases
          </p>
          <PhraseList phrases={c.phrases} />
        </section>
      ))}

      <section id="dialogos" className="mt-10 scroll-mt-20">
        <h2 className="font-display text-2xl font-semibold">Diálogos</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Conversas completas: ouça a sua fala e a resposta que você provavelmente vai receber.
        </p>
        <div className="grid gap-4">
          {premiumDialogues.map((d) => (
            <DialogueCard key={d.id} dialogue={d} />
          ))}
        </div>
      </section>
    </main>
  );
}
