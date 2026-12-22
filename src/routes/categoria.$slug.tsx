import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { ArrowLeft, Phone } from "lucide-react";

import { CategoryIcon } from "@/components/CategoryIcon";
import { LockedPhraseList } from "@/components/LockedPhraseList";
import { PhraseList } from "@/components/PhraseList";
import { getCategory } from "@/data/phrases";
import { premiumForFreeCategory } from "@/data/premium";
import { usePremium } from "@/lib/premium";

export const Route = createFileRoute("/categoria/$slug")({
  loader: ({ params }) => {
    const category = getCategory(params.slug);
    if (!category) throw notFound();
    return { name: category.name, description: category.description };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Categoria — Polonês Prático" }, { name: "robots", content: "noindex" }],
      };
    }
    const title = `${loaderData.name}: frases em polonês — Polonês Prático`;
    const description = `${loaderData.description}. Frases em polonês com pronúncia para brasileiros, áudio e tela cheia para mostrar.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoryPage,
  notFoundComponent: CategoryNotFound,
  errorComponent: CategoryError,
});

function BackLink() {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-1.5 rounded-lg py-2 text-sm font-medium text-muted-foreground hover:text-primary"
    >
      <ArrowLeft className="size-4" aria-hidden="true" />
      Todas as categorias
    </Link>
  );
}

function CategoryNotFound() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <BackLink />
      <h1 className="mt-4 font-display text-3xl font-semibold">Categoria não encontrada</h1>
      <p className="mt-2 text-muted-foreground">Volte ao início e escolha uma das categorias.</p>
    </main>
  );
}

function CategoryError({ error }: ErrorComponentProps) {
  console.error(error);
  return (
    <main className="mx-auto max-w-3xl px-4 py-10">
      <BackLink />
      <h1 className="mt-4 font-display text-3xl font-semibold">Não foi possível abrir</h1>
      <p className="mt-2 text-muted-foreground">Recarregue a página para tentar de novo.</p>
    </main>
  );
}

function CategoryPage() {
  const { slug } = Route.useParams();
  const premium = usePremium();
  const category = getCategory(slug);
  if (!category) return <CategoryNotFound />;

  return (
    <main className="mx-auto max-w-3xl px-4 pt-4">
      <BackLink />
      <header className="mt-2 mb-6 grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4">
        <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-secondary text-primary">
          <CategoryIcon slug={category.slug} className="size-6" />
        </span>
        <div className="min-w-0">
          <h1 className="font-display text-3xl leading-tight font-semibold">{category.name}</h1>
          <p className="text-sm text-muted-foreground">
            {category.description} · {category.phrases.length} frases
          </p>
        </div>
      </header>
      {category.tip ? (
        <p className="mb-4 flex items-center gap-2 rounded-xl border border-sun bg-sun-soft px-4 py-3 text-sm font-medium text-sun-foreground">
          <Phone className="size-4 shrink-0" aria-hidden="true" />
          {category.tip}
        </p>
      ) : null}
      <p className="mb-3 text-xs text-muted-foreground">
        Toque na frase para abrir em tela cheia e mostrar para a pessoa.
      </p>
      <PhraseList phrases={category.phrases} />
      {premiumForFreeCategory(category.slug).length > 0 ? (
        <section className="mt-8">
          <h2 className="mb-3 font-display text-xl font-semibold">
            {premium ? "Mais frases do seu Premium" : "Mais frases no Premium"}
          </h2>
          {premium ? (
            <PhraseList phrases={premiumForFreeCategory(category.slug)} />
          ) : (
            <LockedPhraseList phrases={premiumForFreeCategory(category.slug)} />
          )}
        </section>
      ) : null}
    </main>
  );
}
