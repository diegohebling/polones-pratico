import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

const linkClass = "underline underline-offset-2 hover:text-primary";

export function LegalLinks({ className }: { className?: string }) {
  return (
    <nav aria-label="Informações legais" className={className}>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
        <li>
          <Link to="/termos" className={linkClass}>
            Termos de Uso
          </Link>
        </li>
        <li>
          <Link to="/privacidade" className={linkClass}>
            Privacidade
          </Link>
        </li>
        <li>
          <Link to="/reembolso" className={linkClass}>
            Reembolso
          </Link>
        </li>
      </ul>
    </nav>
  );
}

/** Texto usado nas três páginas: não há e-mail próprio do app cadastrado. */
export function ContactNote() {
  return (
    <p>
      O Polonês Prático é uma ferramenta automática e não tem atendimento em tempo real. Para pedir
      ajuda com a compra ou um reembolso, fale com o responsável pelo Polonês Prático usando o
      contato de suporte que aparece no recibo que a Stripe envia para o seu e-mail depois do
      pagamento. Informe o e-mail usado na compra e a data do pagamento.
    </p>
  );
}

export function LegalPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="mx-auto max-w-3xl px-4 pt-8">
      <h1 className="font-display text-3xl font-semibold">{title}</h1>
      <p className="mt-1 text-xs text-muted-foreground">Atualizado em 19 de dezembro de 2026</p>
      <div className="mt-6 text-sm leading-relaxed text-foreground [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2 [&_h2]:mt-8 [&_h2]:mb-2 [&_h2]:font-display [&_h2]:text-xl [&_h2]:font-semibold [&_li]:mt-1.5 [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        {children}
      </div>
      <LegalLinks className="mt-10 border-t border-border pt-6 text-xs text-muted-foreground" />
    </main>
  );
}
