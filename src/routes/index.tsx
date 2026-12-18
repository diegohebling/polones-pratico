import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Crown, Search, X } from "lucide-react";
import { useEffect, useState } from "react";

import { CategoryIcon } from "@/components/CategoryIcon";
import { PhraseList } from "@/components/PhraseList";
import { allPhrases, categories, phraseOfTheDay, searchPhrases, type Phrase } from "@/data/phrases";

const description =
  "Frases prontas em polonês com pronúncia para brasileiro ler, áudio e tela cheia para mostrar: médico, mercado, transporte, aluguel, trabalho e mais.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { q?: string } => {
    const q = search["q"];
    return typeof q === "string" && q.length > 0 ? { q } : {};
  },
  head: () => ({
    meta: [
      { title: "Polonês Prático para Brasileiros — frases prontas com pronúncia" },
      { name: "description", content: description },
      { property: "og:title", content: "Polonês Prático para Brasileiros" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const { q = "" } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [text, setText] = useState(q);
  const [daily, setDaily] = useState<Phrase | null>(null);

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

  return (
    <main>
      <section className="bg-hero text-primary-foreground">
        <div className="mx-auto max-w-3xl px-4 pt-8 pb-14">
          <p className="text-sm font-medium text-sun">Para brasileiros na Polônia</p>
          <h1 className="mt-2 font-display text-4xl leading-[1.1] font-semibold text-balance sm:text-5xl">
            A frase certa em polonês, na hora que você precisa.
          </h1>
          <p className="mt-3 max-w-xl text-primary-foreground/80">
            {allPhrases.length} frases prontas. Leia, ouça ou mostre a tela para a pessoa.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4">
        <div className="relative -mt-7">
          <label htmlFor="busca" className="sr-only">
            Buscar frase em português ou polonês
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
            placeholder="Buscar em português ou polonês"
            className="h-14 w-full rounded-2xl border border-border bg-card pr-12 pl-12 text-base text-foreground shadow-soft placeholder:text-muted-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring [&::-webkit-search-cancel-button]:hidden"
          />
          {text ? (
            <button
              type="button"
              onClick={() => update("")}
              aria-label="Limpar busca"
              className="absolute top-1/2 right-2 inline-flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-accent"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        {query ? (
          <section aria-live="polite" className="mt-6">
            <h2 className="mb-3 text-sm font-medium text-muted-foreground">
              {results.length === 0
                ? `Nenhuma frase encontrada para “${query}”`
                : `${results.length} ${results.length === 1 ? "frase encontrada" : "frases encontradas"}`}
            </h2>
            {results.length === 0 ? (
              <p className="rounded-2xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
                Tente uma palavra mais simples, como “médico”, “bilet” ou “conta”.
              </p>
            ) : (
              <PhraseList phrases={results} showCategory />
            )}
          </section>
        ) : (
          <>
            <section className="mt-8">
              <h2 className="mb-3 font-display text-xl font-semibold">Frase do dia</h2>
              {daily ? (
                <PhraseList phrases={[daily]} showCategory />
              ) : (
                <div className="h-44 animate-pulse rounded-2xl bg-muted" />
              )}
            </section>

            <section className="mt-10">
              <h2 className="mb-3 font-display text-xl font-semibold">Categorias</h2>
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
                to="/premium"
                className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 rounded-2xl border border-sun bg-sun-soft p-5 transition-colors hover:bg-sun/30 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
              >
                <span className="min-w-0">
                  <span className="flex items-center gap-2 text-sm font-medium text-sun-foreground">
                    <Crown className="size-4 shrink-0" aria-hidden="true" />
                    Premium · em breve
                  </span>
                  <span className="mt-1 block font-display text-lg font-semibold text-foreground">
                    Versão completa por 29 zł, pagamento único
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
