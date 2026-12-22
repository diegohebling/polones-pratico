import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Crown } from "lucide-react";

import { PhraseList } from "@/components/PhraseList";
import { allPhrases, categories } from "@/data/phrases";
import { premiumDialogues, premiumPhrases } from "@/data/premium";
import { APP_URL } from "@/lib/share";

const TOTAL = allPhrases.length + premiumPhrases.length;
const title = "Frases em polonês para brasileiros na Polônia — Polonês Prático";
const description = `${allPhrases.length} frases grátis em polonês com pronúncia para brasileiro ler e áudio: mercado, farmácia, médico, transporte, trabalho, repartição e emergência. Premium com ${TOTAL} frases e ${premiumDialogues.length} diálogos por 29 zł, pagamento único.`;

export const Route = createFileRoute("/frases-em-polones-para-brasileiros")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${APP_URL}/frases-em-polones-para-brasileiros` },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${APP_URL}/frases-em-polones-para-brasileiros` }],
  }),
  component: SeoPage,
});

const faq = [
  {
    q: "Preciso saber polonês para usar?",
    a: "Não. Cada frase vem com tradução e pronúncia escrita para brasileiro ler em voz alta. Você também pode ouvir o áudio ou mostrar a tela para a pessoa.",
  },
  {
    q: "Quantas frases são grátis?",
    a: `São ${allPhrases.length} frases grátis, sem conta e sem cadastro. O Premium adiciona ${premiumPhrases.length} frases e ${premiumDialogues.length} diálogos completos, totalizando ${TOTAL} frases.`,
  },
  {
    q: "Quanto custa o Premium?",
    a: "29 zł, pagamento único, sem mensalidade. Dá para pagar com BLIK, cartão ou Apple Pay, e as atualizações futuras de frases e diálogos estão incluídas.",
  },
  {
    q: "Funciona no celular?",
    a: "Sim. Abre no navegador do Android e do iPhone e pode ser adicionado à tela inicial, como um aplicativo.",
  },
];

function SeoPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pt-8">
      <p className="text-sm font-medium text-leaf">Para brasileiros na Polônia</p>
      <h1 className="mt-1 font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
        Frases em polonês para brasileiros: {allPhrases.length} grátis, com pronúncia e áudio
      </h1>
      <p className="mt-3 leading-relaxed text-muted-foreground">
        Chegou na Polônia e trava na hora de falar? Aqui ficam separadas as frases que brasileiro
        mais usa no dia a dia: mercado, farmácia e médico, transporte, trabalho, aluguel,
        repartição e emergência. Leia a pronúncia, ouça o áudio ou mostre a tela. Sem conta, sem
        cadastro.
      </p>

      <div className="mt-5 flex flex-wrap gap-2">
        <Link
          to="/"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          Usar as {allPhrases.length} frases grátis
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link
          to="/premium"
          className="inline-flex h-12 items-center gap-2 rounded-full border border-sun bg-sun-soft px-6 font-medium text-sun-foreground transition-colors hover:bg-sun/30 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Crown className="size-4" aria-hidden="true" />
          Premium: {TOTAL} frases, 29 zł uma vez
        </Link>
      </div>

      {categories.map((c) => (
        <section key={c.slug} className="mt-10">
          <h2 className="font-display text-2xl font-semibold">
            {c.name}: frases em polonês
          </h2>
          <p className="mb-4 text-sm text-muted-foreground">
            {c.description} · {c.phrases.length} frases grátis nesta situação.
          </p>
          <PhraseList phrases={c.phrases.slice(0, 3)} />
          <Link
            to="/categoria/$slug"
            params={{ slug: c.slug }}
            className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary underline underline-offset-4"
          >
            Ver todas as frases de {c.name.toLowerCase()}
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </section>
      ))}

      <section className="mt-12">
        <h2 className="font-display text-2xl font-semibold">Perguntas frequentes</h2>
        <div className="mt-4 grid gap-4">
          {faq.map((item) => (
            <div key={item.q} className="rounded-2xl border border-border bg-card p-5 shadow-soft">
              <h3 className="font-medium text-foreground">{item.q}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
