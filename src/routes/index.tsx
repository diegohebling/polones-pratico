import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Crown, Play, Search, X } from "lucide-react";
import { useEffect, useState } from "react";

import { CategoryIcon } from "@/components/CategoryIcon";
import { DialogueCard } from "@/components/DialogueCard";
import { InstallHint } from "@/components/InstallHint";
import { LockedPhraseList } from "@/components/LockedPhraseList";
import { PhraseList } from "@/components/PhraseList";
import {
  allPhrases,
  categories,
  phraseOfTheDay,
  quickSituations,
  searchPhrases,
  type Phrase,
} from "@/data/phrases";
import { premiumDialogues, premiumPhrases, SAMPLE_DIALOGUE_ID, searchPremiumPhrases } from "@/data/premium";
import { useFavorites } from "@/lib/favorites";
import { usePremium } from "@/lib/premium";
import { useRecents } from "@/lib/recents";
import { APP_URL } from "@/lib/share";

const title = "Polonês Prático — frases em polonês para brasileiros na Polônia";
const description = `${allPhrases.length} frases grátis em polonês com pronúncia para brasileiro ler e áudio: tram e ônibus, mercado, farmácia e médico, trabalho, repartição e emergência.`;

const FAVORITES_ON_HOME = 3;
const RECENTS_ON_HOME = 5;

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q.length > 0 ? { q } : {};
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${APP_URL}/` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${APP_URL}/` }],
  }),
  component: Index,
});

function Index() {
  const { q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(q);
  const [daily, setDaily] = useState<Phrase | null>(null);
  const favorites = useFavorites();
  const recents = useRecents();
  const premium = usePremium();

  // A data vem do aparelho da pessoa, então só é calculada no navegador.
  useEffect(() => {
    setDaily(phraseOfTheDay(new Date()));
  }, []);

  useEffect(() => {
    setText(q);
  }, [q]);

  const update = (value: string) => {
    setText(value);
    void navigate({ to: ".", search: value ? { q: value } : {}, replace: true });
  };

  const query = text.trim();
  const results = query ? searchPhrases(query) : [];
  const premiumResults = query ? searchPremiumPhrases(query, premium) : [];

  // Frases Premium salvas só aparecem enquanto o Premium está ativo neste aparelho.
  const pool = premium ? [...allPhrases, ...premiumPhrases] : allPhrases;
  const byId = new Map(pool.map((p) => [p.id, p]));
  const pick = (ids: readonly string[]) =>
    ids.map((id) => byId.get(id)).filter((p): p is Phrase => p !== undefined);
  const favoritePhrases = pick([...favorites].reverse());
  const recentPhrases = pick(recents).slice(0, RECENTS_ON_HOME);

  return (
    <main>
      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto max-w-3xl px-4 pt-6 pb-7">
          <p className="text-sm font-medium text-sun">Para brasileiros na Polônia</p>
          <h1 className="mt-1 font-display text-3xl leading-[1.12] font-semibold text-balance sm:text-4xl">
            A frase certa em polonês, na hora que você precisa.
          </h1>

          <div className="relative mt-5">
            <label htmlFor="busca" className="sr-only">
              O que você precisa falar agora? Busque em português ou polonês
            </label>
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
            />
            <input
              id="busca"
              type="search"
              inputMode="search"
              autoComplete="off"
              value={text}
              onChange={(e) => update(e.target.value)}
              placeholder="O que você precisa falar agora?"
              className="h-16 w-full rounded-2xl border border-border bg-card pr-12 pl-12 text-lg text-foreground shadow-soft placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-sun [&::-webkit-search-cancel-button]:hidden"
            />
            {text ? (
              <button
                type="button"
                onClick={() => update("")}
                aria-label="Limpar busca"
                className="absolute top-1/2 right-2 inline-flex size-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-accent"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <p className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-primary-foreground/85">
            <span>
              <strong className="font-semibold text-primary-foreground">
                {allPhrases.length} frases grátis
              </strong>{" "}
              · {allPhrases.length + premiumPhrases.length} no total com o Premium ·{" "}
              {premiumDialogues.length} diálogos · leia, ouça ou mostre a tela
            </span>
            <Link
              to={premium ? "/premium-conteudo" : "/premium"}
              className="inline-flex items-center gap-1 font-medium text-sun underline underline-offset-4"
            >
              <Crown className="size-3.5" aria-hidden="true" />
              {premium ? "Premium ativo" : "Ver o Premium"}
            </Link>
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4">
        {query ? (
          <section aria-live="polite" className="mt-6">
            <h2 className="mb-3 text-sm font-medium text-muted-foreground">
              {results.length === 0
                ? `Nenhuma frase encontrada para “${query}”`
                : `${results.length} ${results.length === 1 ? "frase encontrada" : "frases encontradas"}`}
            </h2>
            {results.length === 0 && premiumResults.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                Tente uma palavra mais simples, como “médico”, “bilet” ou “conta”.
              </p>
            ) : (
              <>
                {results.length > 0 ? <PhraseList phrases={results} showCategory /> : null}
                {premiumResults.length > 0 ? (
                  <div className="mt-4">
                    <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-gold">
                      <Crown className="size-4" aria-hidden="true" />
                      {premium ? "No seu Premium" : "No Premium, 29 zł uma vez"}
                    </h3>
                    {premium ? (
                      <PhraseList phrases={premiumResults} showCategory />
                    ) : (
                      <LockedPhraseList phrases={premiumResults.slice(0, 6)} />
                    )}
                  </div>
                ) : null}
              </>
            )}
          </section>
        ) : (
          <>
            <nav aria-label="Situações rápidas" className="mt-5">
              <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {quickSituations.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to="/categoria/$slug"
                      params={{ slug: s.slug }}
                      className="grid min-h-14 grid-cols-[auto_minmax(0,1fr)] items-center gap-2.5 rounded-xl border border-border bg-card px-3 py-2 text-sm leading-tight font-medium text-foreground shadow-soft transition-colors hover:border-leaf focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="inline-flex size-9 items-center justify-center rounded-lg bg-secondary text-primary">
                        <CategoryIcon slug={s.slug} className="size-5" />
                      </span>
                      <span className="min-w-0">{s.label}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <section className="mt-8">
              <h2 className="mb-3 font-display text-xl font-semibold">Frase do dia</h2>
              {daily ? (
                <PhraseList phrases={[daily]} showCategory />
              ) : (
                <div className="h-48 animate-pulse rounded-2xl bg-muted" />
              )}
            </section>

            <section className="mt-8" data-testid="home-sample-dialogue">
              <h2 className="mb-3 font-display text-xl font-semibold">
                Um diálogo inteiro, grátis
              </h2>
              {premiumDialogues
                .filter((d) => d.id === SAMPLE_DIALOGUE_ID)
                .map((d) => (
                  <DialogueCard key={d.id} dialogue={d} badge="Amostra grátis" />
                ))}
              <Link
                to="/videos"
                className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-border bg-card px-5 py-4 font-medium text-foreground shadow-soft transition-colors hover:border-leaf focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Play className="size-5 text-primary" aria-hidden="true" />
                Ver os vídeos de frases reais
              </Link>
            </section>

            <InstallHint />

            {favoritePhrases.length > 0 ? (
              <section className="mt-8" data-testid="home-favorites">
                <div className="mb-3 flex items-baseline justify-between gap-3">
                  <h2 className="font-display text-xl font-semibold">Meus favoritos</h2>
                  {favoritePhrases.length > FAVORITES_ON_HOME ? (
                    <Link
                      to="/favoritos"
                      className="shrink-0 text-sm font-medium text-primary underline underline-offset-4"
                    >
                      Ver todos ({favoritePhrases.length})
                    </Link>
                  ) : null}
                </div>
                <PhraseList phrases={favoritePhrases.slice(0, FAVORITES_ON_HOME)} showCategory />
              </section>
            ) : null}

            {recentPhrases.length > 0 ? (
              <section className="mt-8" data-testid="home-recents">
                <h2 className="mb-3 font-display text-xl font-semibold">Vistos recentemente</h2>
                <PhraseList phrases={recentPhrases} showCategory />
              </section>
            ) : null}

            <section className="mt-10">
              <h2 className="mb-3 font-display text-xl font-semibold">Todas as categorias</h2>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      to="/categoria/$slug"
                      params={{ slug: c.slug }}
                      className="group flex h-full flex-col rounded-2xl border border-border bg-card p-4 shadow-soft transition-colors hover:border-leaf focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <span className="inline-flex size-10 items-center justify-center rounded-xl bg-secondary text-primary transition-colors group-hover:bg-sun group-hover:text-sun-foreground">
                        <CategoryIcon slug={c.slug} className="size-5" />
                      </span>
                      <span className="mt-3 font-medium leading-tight text-foreground">
                        {c.name}
                      </span>
                      <span className="mt-1 text-xs text-muted-foreground">
                        {c.phrases.length} frases
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10">
              <Link
                to={premium ? "/premium-conteudo" : "/premium"}
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-sun bg-sun-soft p-5 transition-colors hover:bg-sun/30 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-sm font-medium text-sun-foreground">
                    <Crown className="size-4 shrink-0" aria-hidden="true" />
                    {premium ? "Premium ativo neste aparelho" : "Premium"}
                  </span>
                  <span className="mt-1 block font-display text-lg font-semibold text-foreground">
                    {premium
                      ? "Abrir as frases extras e os diálogos"
                      : `${allPhrases.length + premiumPhrases.length} frases no total e ${premiumDialogues.length} diálogos por 29 zł, pagamento único`}
                  </span>
                </span>
                <ArrowRight className="size-5 shrink-0 text-sun-foreground" aria-hidden="true" />
              </Link>
            </section>
          </>
        )}
      </div>
    </main>
  );
}
