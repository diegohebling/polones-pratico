import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown, Crown, MessageCircle, Minus, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

import { DialogueCard } from "@/components/DialogueCard";
import { LegalLinks } from "@/components/LegalPage";
import { GoldLock } from "@/components/LockedPhraseList";
import { allPhrases } from "@/data/phrases";
import { premiumCategories, premiumDialogues, premiumPhrases, SAMPLE_DIALOGUE_ID } from "@/data/premium";
import { PREMIUM_BUY_URL, usePremium } from "@/lib/premium";
import { APP_URL, sharePremium } from "@/lib/share";

const FREE = allPhrases.length;
const EXTRA = premiumPhrases.length;
const DIALOGUES = premiumDialogues.length;
const TOTAL = FREE + EXTRA;

const title = `Premium: ${TOTAL} frases, ${DIALOGUES} diálogos e biblioteca de vídeos por 29 zł — Polonês Prático`;
const description = `Premium do Polonês Prático por 29 zł: pagamento único, sem mensalidade, com BLIK, cartão ou Apple Pay. Mais ${EXTRA} frases, ${DIALOGUES} diálogos completos e a biblioteca de vídeos sem anúncio, com os vídeos novos entrando.`;

export const Route = createFileRoute("/premium")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${APP_URL}/premium` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${APP_URL}/premium` }],
  }),
  component: PremiumPage,
});

const situations = premiumCategories.map((c) => c.name.toLowerCase()).join(", ");

type Cell = string | boolean;
const comparison: { label: string; free: Cell; premium: Cell }[] = [
  { label: "Frases prontas", free: `${FREE}`, premium: `${TOTAL} no total` },
  { label: "Diálogos completos", free: "1 amostra", premium: `${DIALOGUES}` },
  {
    label: "Biblioteca de vídeos",
    free: "1 vídeo de amostra",
    premium: "Completa, sem anúncio, com os vídeos novos entrando",
  },
  { label: "Atualizações futuras incluídas", free: false, premium: true },
  { label: `Novas situações: ${situations}`, free: false, premium: true },
  { label: "Pronúncia para brasileiro ler e áudio", free: true, premium: true },
  { label: "Tela cheia para mostrar à pessoa", free: true, premium: true },
  { label: "Preço", free: "0 zł", premium: "29 zł, uma vez" },
];

/** Uma frase de cada situação: a tradução aparece, o polonês fica bloqueado. */
const previewPhrases = premiumCategories.flatMap((c) =>
  c.phrases.slice(0, 1).map((p) => ({ id: p.id, pt: p.pt, category: c.name, masked: mask(p.pl) })),
);

/** Troca as letras por outras, para a prévia borrada não entregar a frase real na página. */
function mask(text: string): string {
  const filler = "polskiwpraktyce";
  let i = 0;
  return text.replace(/\p{L}/gu, () => filler[i++ % filler.length] ?? "a");
}

const faq: { q: string; a: ReactNode }[] = [
  {
    q: "É pagamento único?",
    a: "Sim. Você paga 29 zł uma vez. Não há mensalidade, assinatura nem cobrança recorrente.",
  },
  {
    q: "Precisa de conta?",
    a: "Não precisa. A conta é opcional: ela guarda o Premium pelo e-mail do pagamento, para você ativar e usar em outro aparelho. Sem conta, o Premium continua ativo no aparelho e no navegador usados no pagamento.",
  },
  {
    q: "Funciona no celular?",
    a: "Sim. O app abre no navegador do celular, no Android e no iPhone, e pode ser adicionado à tela inicial. É preciso ter internet, e o áudio usa a voz em polonês do próprio aparelho.",
  },
  {
    q: "Como desbloqueia depois de pagar?",
    a: (
      <>
        Depois do pagamento, a Stripe traz você de volta para o app e o Premium é ativado no
        aparelho usado no pagamento. Para usar em outro aparelho, crie a conta opcional com o mesmo
        e-mail do pagamento e ative o Premium nela. Se algo der errado, veja a página de{" "}
        <Link to="/reembolso" className="text-primary underline underline-offset-2">
          Reembolso
        </Link>
        .
      </>
    ),
  },
];

function CompareCell({ value }: { value: Cell }) {
  if (typeof value === "string") return <>{value}</>;
  return value ? (
    <>
      <Check className="mx-auto size-4 text-primary" aria-hidden="true" />
      <span className="sr-only">Sim</span>
    </>
  ) : (
    <>
      <Minus className="mx-auto size-4 text-muted-foreground" aria-hidden="true" />
      <span className="sr-only">Não</span>
    </>
  );
}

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
          <h1 className="mt-4 font-display text-3xl leading-tight font-semibold text-balance sm:text-4xl">
            {TOTAL} frases, {DIALOGUES} diálogos completos e a biblioteca de vídeos em polonês
          </h1>
          <p className="mt-2 text-primary-foreground/85">
            As {FREE} grátis, mais {EXTRA} frases Premium e a biblioteca completa de vídeos, sem
            anúncio. Quem compra recebe as próximas frases, diálogos e vídeos adicionados sem pagar
            de novo: atualizações incluídas.
          </p>
          <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
            <span className="font-display text-5xl font-semibold text-sun">29 zł</span>
            <span className="text-primary-foreground/80">pagamento único, sem mensalidade</span>
          </p>
        </div>

        <div className="px-4 py-6 sm:px-6">
          {active ? (
            <div data-testid="premium-active">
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
              <p className="mt-4 text-center text-xs text-muted-foreground">
                {EXTRA} frases extras em {situations}, e {DIALOGUES} diálogos completos.
              </p>
            </div>
          ) : (
            <>
              <h2 className="font-display text-xl font-semibold">Grátis x Premium</h2>
              <table className="mt-3 w-full border-separate border-spacing-0 text-sm">
                <thead>
                  <tr>
                    <th className="w-1/2" />
                    <th scope="col" className="px-2 py-2 text-center font-semibold">
                      Grátis
                    </th>
                    <th
                      scope="col"
                      className="rounded-t-xl bg-sun-soft px-2 py-2 text-center font-semibold text-sun-foreground"
                    >
                      Premium
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, i) => (
                    <tr key={row.label}>
                      <th
                        scope="row"
                        className="border-t border-border py-3 pr-2 text-left font-normal text-foreground"
                      >
                        {row.label}
                      </th>
                      <td className="border-t border-border px-2 py-3 text-center text-muted-foreground">
                        <CompareCell value={row.free} />
                      </td>
                      <td
                        className={`border-t border-sun/40 bg-sun-soft px-2 py-3 text-center font-semibold text-sun-foreground ${i === comparison.length - 1 ? "rounded-b-xl" : ""}`}
                      >
                        <CompareCell value={row.premium} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-xs text-muted-foreground">
                As {FREE} frases atuais continuam gratuitas para sempre.
              </p>

              <section className="mt-8" data-testid="premium-preview">
                <h2 className="font-display text-xl font-semibold">O que tem dentro</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Prévia do conteúdo. O polonês, a pronúncia e o áudio aparecem depois do
                  desbloqueio.
                </p>

                <h3 className="mt-5 text-sm font-semibold text-foreground">
                  Veja um diálogo inteiro, grátis
                </h3>
                <div className="mt-2" data-testid="sample-dialogue">
                  {premiumDialogues
                    .filter((d) => d.id === SAMPLE_DIALOGUE_ID)
                    .map((d) => (
                      <DialogueCard key={d.id} dialogue={d} badge="Amostra grátis" />
                    ))}
                </div>

                <h3 className="mt-6 text-sm font-semibold text-foreground">
                  E mais {DIALOGUES - 1} diálogos completos no Premium
                </h3>
                <ul className="mt-2 grid gap-2">
                  {premiumDialogues
                    .filter((d) => d.id !== SAMPLE_DIALOGUE_ID)
                    .map((d) => (
                    <li
                      key={d.id}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-background px-4 py-3"
                    >
                      <span className="min-w-0">
                        <span className="block font-medium text-foreground">{d.title}</span>
                        <span className="block text-sm text-muted-foreground">
                          {d.situation} · {d.lines.length} falas
                        </span>
                      </span>
                      <GoldLock />
                    </li>
                  ))}
                </ul>

                <h3 className="mt-6 text-sm font-semibold text-foreground">
                  {EXTRA} frases extras, por exemplo
                </h3>
                <ul className="mt-2 grid gap-2">
                  {previewPhrases.map((p) => (
                    <li
                      key={p.id}
                      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-xl border border-border bg-background px-4 py-3"
                    >
                      <span className="min-w-0">
                        <span className="block text-xs font-medium tracking-wide text-leaf uppercase">
                          {p.category}
                        </span>
                        <span className="block text-sm text-muted-foreground">{p.pt}</span>
                        <span
                          aria-hidden="true"
                          className="mt-1 block font-display text-xl font-medium text-foreground blur-[5px] select-none"
                        >
                          {p.masked}
                        </span>
                        <span className="sr-only">Frase em polonês bloqueada</span>
                      </span>
                      <GoldLock />
                    </li>
                  ))}
                </ul>
              </section>

              <div className="mt-8">
                <ul
                  aria-label="Formas de pagamento"
                  className="mb-3 flex flex-wrap justify-center gap-2 text-xs font-semibold text-secondary-foreground"
                >
                  {["BLIK", "Cartão", "Apple Pay"].map((m) => (
                    <li key={m} className="rounded-full border border-border bg-secondary px-3 py-1">
                      {m}
                    </li>
                  ))}
                </ul>
                <a
                  href={PREMIUM_BUY_URL}
                  data-testid="premium-buy"
                  className="flex w-full flex-col items-center justify-center rounded-2xl bg-primary px-5 py-4 text-center text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <span className="text-base font-semibold">
                    Comprar Premium por 29 zł — pagamento único
                  </span>
                  <span className="mt-0.5 text-sm text-primary-foreground/85">
                    Sem assinatura · pague com BLIK ou cartão (Apple Pay também)
                  </span>
                </a>
                <p className="mt-4 flex items-start justify-center gap-2 text-center text-sm leading-relaxed text-foreground">
                  <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>
                    Pagamento único de 29 zł, sem mensalidade, com BLIK, cartão ou Apple Pay na
                    página segura da Stripe. Atualizações incluídas. Se algo der errado, veja a{" "}
                    <Link to="/reembolso" className="font-medium text-primary underline underline-offset-2">
                      página de reembolso
                    </Link>
                    .
                  </span>
                </p>
                <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
                  Depois de pagar, você volta para o app e o Premium é ativado no aparelho usado no
                  pagamento. A conta é opcional e guarda o Premium pelo e-mail do pagamento, para
                  usar em outro aparelho.
                </p>
                <button
                  type="button"
                  onClick={() => void sharePremium(TOTAL, FREE)}
                  className="mt-5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-border bg-background px-6 text-sm font-medium text-foreground transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <MessageCircle className="size-4" aria-hidden="true" />
                  Compartilhar no WhatsApp
                </button>
              </div>

              <section className="mt-8">
                <h2 className="font-display text-xl font-semibold">Perguntas frequentes</h2>
                <div className="mt-3 grid gap-2">
                  {faq.map((item) => (
                    <details
                      key={item.q}
                      className="group rounded-xl border border-border bg-background px-4"
                    >
                      <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3.5 font-medium [&::-webkit-details-marker]:hidden">
                        {item.q}
                        <ChevronDown
                          className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                          aria-hidden="true"
                        />
                      </summary>
                      <p className="pb-4 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
                    </details>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </div>

      <LegalLinks className="mt-6 text-xs text-muted-foreground" />
    </main>
  );
}
