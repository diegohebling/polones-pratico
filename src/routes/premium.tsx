import { createFileRoute } from "@tanstack/react-router";
import { Check, Crown } from "lucide-react";
import { useState } from "react";

const description =
  "Versão completa do Polonês Prático por 29 zł, pagamento único e sem assinatura. Em breve.";

export const Route = createFileRoute("/premium")({
  head: () => ({
    meta: [
      { title: "Premium por 29 zł — Polonês Prático" },
      { name: "description", content: description },
      { property: "og:title", content: "Premium por 29 zł — Polonês Prático" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PremiumPage,
});

const benefits = [
  "Muito mais frases em todas as categorias",
  "Novas situações: banco, correios, escola e creche",
  "Diálogos prontos, com a resposta que você pode ouvir",
  "Funciona sem internet",
  "Paga uma vez e é seu, sem assinatura",
];

function PremiumPage() {
  const [interested, setInterested] = useState(false);

  return (
    <main className="mx-auto max-w-3xl px-4 pt-8">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <div className="bg-hero px-6 py-8 text-primary-foreground">
          <span className="inline-flex items-center gap-2 rounded-full bg-sun px-3 py-1 text-xs font-semibold text-sun-foreground">
            <Crown className="size-3.5" aria-hidden="true" />
            Premium · em breve
          </span>
          <h1 className="mt-4 font-display text-3xl leading-tight font-semibold sm:text-4xl">
            A versão completa do Polonês Prático
          </h1>
          <p className="mt-4 flex items-baseline gap-2">
            <span className="font-display text-5xl font-semibold text-sun">29 zł</span>
            <span className="text-primary-foreground/80">pagamento único</span>
          </p>
        </div>

        <div className="px-6 py-6">
          <ul className="grid gap-3">
            {benefits.map((b) => (
              <li key={b} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 text-sm">
                <span className="mt-0.5 inline-flex size-5 items-center justify-center rounded-full bg-secondary text-primary">
                  <Check className="size-3.5" aria-hidden="true" />
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => setInterested(true)}
            className="mt-7 inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Tenho interesse
          </button>

          <div aria-live="polite">
            {interested ? (
              <p className="mt-4 rounded-xl border border-sun bg-sun-soft px-4 py-3 text-sm text-sun-foreground">
                <strong className="font-semibold">Em breve!</strong> O Premium ainda não está à
                venda. Nada foi cobrado e nenhum dado seu foi pedido.
              </p>
            ) : (
              <p className="mt-4 text-center text-xs text-muted-foreground">
                Nada é cobrado agora. As frases atuais continuam gratuitas.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
