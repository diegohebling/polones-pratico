import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, Crown } from "lucide-react";

import { LegalLinks } from "@/components/LegalPage";
import { allPhrases } from "@/data/phrases";
import { premiumCategories, premiumDialogues, premiumPhrases } from "@/data/premium";
import { PREMIUM_BUY_URL, usePremium } from "@/lib/premium";

const description =
  "Premium do Polonês Prático por 29 zł: pagamento único, sem assinatura, com BLIK, cartão ou Apple Pay. Frases extras e diálogos prontos.";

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

const situations = premiumCategories.map((c) => c.name.toLowerCase()).join(", ");

const benefits = [
  `${premiumPhrases.length} frases extras em ${premiumCategories.length} novas situações: ${situations}`,
  `${premiumDialogues.length} diálogos prontos, com as falas da outra pessoa para você ouvir`,
  "Tudo com pronúncia para brasileiro ler e botão de ouvir",
  "Paga uma vez, sem assinatura e sem cobrança recorrente",
  `As ${allPhrases.length} frases atuais continuam gratuitas`,
];

function PremiumPage() {
  const active = usePremium();

  return (
    <main className="mx-auto max-w-3xl px-4 pt-8">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <div className="bg-hero px-6 py-8 text-primary-foreground">
          <span className="inline-flex items-center gap-2 rounded-full bg-sun px-3 py-1 text-xs font-semibold text-sun-foreground">
            <Crown className="size-3.5" aria-hidden="true" />
            {active ? "Premium ativo neste aparelho" : "Premium"}
          </span>
          <h1 className="mt-4 font-display text-3xl leading-tight font-semibold sm:text-4xl">
            Mais frases e diálogos prontos em polonês
          </h1>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
            <span className="font-display text-5xl font-semibold text-sun">29 zł</span>
            <span className="text-primary-foreground/80">pagamento único, sem assinatura</span>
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

          {active ? (
            <div className="mt-7">
              <p className="rounded-xl border border-sun bg-sun-soft px-4 py-3 text-sm text-sun-foreground">
                <strong className="font-semibold">O Premium está ativo neste aparelho.</strong> Não
                é preciso pagar de novo aqui.
              </p>
              <Link
                to="/premium-conteudo"
                className="mt-4 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                Abrir conteúdo Premium
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          ) : (
            <div className="mt-7">
              <a
                href={PREMIUM_BUY_URL}
                data-testid="premium-buy"
                className="flex w-full flex-col items-center justify-center rounded-2xl bg-primary px-5 py-3.5 text-center text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
              >
                <span className="text-base font-semibold">
                  Comprar Premium por 29 zł — pagamento único
                </span>
                <span className="mt-0.5 text-sm text-primary-foreground/85">
                  Sem assinatura · pague com BLIK ou cartão (Apple Pay também)
                </span>
              </a>
              <p className="mt-4 text-center text-xs leading-relaxed text-muted-foreground">
                O pagamento é feito na página segura da Stripe. Depois de pagar, você volta para o
                app e o Premium é ativado no aparelho usado no pagamento. Não há conta nem login:
                o Premium vale para este aparelho e navegador.
              </p>
            </div>
          )}
        </div>
      </div>

      <LegalLinks className="mt-6 text-xs text-muted-foreground" />
    </main>
  );
}
