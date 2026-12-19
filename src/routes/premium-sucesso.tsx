import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, CircleAlert, PartyPopper } from "lucide-react";
import { useEffect, useState } from "react";

import { activatePremium } from "@/lib/premium";

const description = "Confirmação do Premium do Polonês Prático e ativação neste aparelho.";

export const Route = createFileRoute("/premium-sucesso")({
  head: () => ({
    meta: [
      { title: "Premium ativado — Polonês Prático" },
      { name: "description", content: description },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Premium ativado — Polonês Prático" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PremiumSuccessPage,
});

function PremiumSuccessPage() {
  // A ativação grava no aparelho, então só acontece no navegador.
  const [status, setStatus] = useState<"pending" | "ok" | "failed">("pending");
  useEffect(() => {
    setStatus(activatePremium() ? "ok" : "failed");
  }, []);

  if (status === "failed") {
    return (
      <main className="mx-auto max-w-3xl px-4 pt-8">
        <div className="rounded-3xl border border-border bg-card p-6 text-center shadow-soft">
          <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-sun-soft text-sun-foreground">
            <CircleAlert className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-3xl font-semibold">
            Não foi possível ativar neste navegador
          </h1>
          <p className="mt-3 text-sm text-muted-foreground">
            Este navegador não deixou o app guardar a ativação (isso acontece em janelas anônimas ou
            com o armazenamento bloqueado). Abra esta mesma página em uma janela normal do navegador
            para ativar o Premium.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-4 pt-8">
      <div className="overflow-hidden rounded-3xl border border-border bg-card shadow-soft">
        <div className="bg-hero px-6 py-8 text-center text-primary-foreground">
          <span className="mx-auto inline-flex size-14 items-center justify-center rounded-full bg-sun text-sun-foreground">
            <PartyPopper className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-4 font-display text-3xl leading-tight font-semibold sm:text-4xl">
            Obrigado! O Premium está ativo neste aparelho
          </h1>
          <p className="mt-3 text-primary-foreground/80">Dziękujemy! (djen-ku-IÉ-mê)</p>
        </div>
        <div className="px-6 py-6" aria-live="polite">
          <p className="text-sm leading-relaxed">
            As frases extras e os diálogos já estão liberados neste aparelho e navegador. A Stripe
            envia o recibo para o e-mail informado no pagamento.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            O Premium não fica ligado a uma conta: ele vale no aparelho usado depois do pagamento.
            Se você apagar os dados do navegador, a ativação deixa de aparecer.
          </p>
          {status === "ok" ? (
            <Link
              to="/premium-conteudo"
              className="mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 font-medium text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Abrir conteúdo Premium
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          ) : (
            <div className="mt-6 h-12 animate-pulse rounded-full bg-muted" />
          )}
        </div>
      </div>
    </main>
  );
}
