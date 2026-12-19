import { createFileRoute, Link } from "@tanstack/react-router";

import { ContactNote, LegalPage } from "@/components/LegalPage";

const description = "Política de reembolso do Premium do Polonês Prático: 29 zł, pagamento único processado pela Stripe.";

export const Route = createFileRoute("/reembolso")({
  head: () => ({
    meta: [
      { title: "Reembolso — Polonês Prático" },
      { name: "description", content: description },
      { property: "og:title", content: "Reembolso — Polonês Prático" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RefundPage,
});

function RefundPage() {
  return (
    <LegalPage title="Reembolso">
      <h2>O que você comprou</h2>
      <p>
        O Premium custa 29 zł, em pagamento único, sem assinatura. Como não há cobrança
        recorrente, não existe nada para cancelar depois da compra. O pagamento é processado pela
        Stripe (BLIK, cartão ou Apple Pay) e o Premium é ativado no aparelho usado no pagamento,
        pela página de confirmação que abre depois de pagar.
      </p>

      <h2>Quando pedir reembolso</h2>
      <ul>
        <li>Você pagou e o Premium não foi ativado no seu aparelho.</li>
        <li>Você foi cobrado mais de uma vez pela mesma compra.</li>
        <li>Você comprou por engano ou o conteúdo não é o que estava descrito.</li>
      </ul>

      <h2>Como pedir</h2>
      <ContactNote />
      <p>
        Cada pedido é analisado pelo responsável pelo Polonês Prático. Quando o reembolso é
        aprovado, ele é feito pela Stripe para o mesmo meio de pagamento usado na compra; o prazo
        para o valor aparecer depende do seu banco.
      </p>

      <h2>Seus direitos</h2>
      <p>
        Nada nesta página reduz os direitos que a lei de defesa do consumidor garante a você.
      </p>

      <p>
        Veja também os <Link to="/termos">Termos de Uso</Link> e a página de{" "}
        <Link to="/privacidade">Privacidade</Link>.
      </p>
    </LegalPage>
  );
}
