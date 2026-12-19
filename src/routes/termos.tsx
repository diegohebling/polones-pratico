import { createFileRoute, Link } from "@tanstack/react-router";

import { ContactNote, LegalPage } from "@/components/LegalPage";

const description = "Termos de Uso do Polonês Prático: frases gratuitas e Premium por 29 zł, pagamento único, sem assinatura.";

export const Route = createFileRoute("/termos")({
  head: () => ({
    meta: [
      { title: "Termos de Uso — Polonês Prático" },
      { name: "description", content: description },
      { property: "og:title", content: "Termos de Uso — Polonês Prático" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage title="Termos de Uso">
      <h2>O que é o Polonês Prático</h2>
      <p>
        O Polonês Prático para Brasileiros é uma ferramenta automática de frases em polonês para
        brasileiros que moram ou viajam na Polônia. Não há atendimento humano em tempo real, conta
        nem login.
      </p>
      <ul>
        <li>As pronúncias escritas são aproximadas, pensadas para um brasileiro ler.</li>
        <li>
          O áudio usa a voz em polonês do seu navegador ou aparelho; a qualidade depende dele.
        </li>
        <li>
          As frases são um apoio para a conversa do dia a dia. Elas não substituem tradução
          juramentada, nem orientação médica ou jurídica. Em emergência na Polônia, ligue 112.
        </li>
      </ul>

      <h2>O que é gratuito</h2>
      <p>
        As frases das categorias da página inicial, a busca, os favoritos e a tela cheia são
        gratuitos e continuam gratuitos.
      </p>

      <h2>Premium</h2>
      <ul>
        <li>
          <strong>Preço:</strong> 29 zł, pagamento único. Não é assinatura e não há cobrança
          recorrente.
        </li>
        <li>
          <strong>Pagamento:</strong> processado pela Stripe, com BLIK, cartão ou Apple Pay. O
          pagamento é feito na página da Stripe, não dentro do app.
        </li>
        <li>
          <strong>Ativação:</strong> depois do pagamento, a Stripe leva você à página de
          confirmação do app, que ativa o Premium no aparelho e navegador usados no pagamento.
        </li>
        <li>
          <strong>Sem conta:</strong> o Premium não fica ligado a uma conta e não é sincronizado
          entre aparelhos. Se você apagar os dados do navegador ou trocar de aparelho, a ativação
          deixa de aparecer.
        </li>
        <li>
          <strong>O que inclui:</strong> as frases extras e os diálogos descritos na página{" "}
          <Link to="/premium">Premium</Link>.
        </li>
      </ul>

      <h2>Reembolso</h2>
      <p>
        As regras estão na página de <Link to="/reembolso">Reembolso</Link>.
      </p>

      <h2>Privacidade</h2>
      <p>
        Veja o que o app guarda e quem recebe dados na página de{" "}
        <Link to="/privacidade">Privacidade</Link>.
      </p>

      <h2>Ajuda e contato</h2>
      <ContactNote />

      <h2>Mudanças</h2>
      <p>
        Estes termos podem ser atualizados. A data no topo da página mostra a última alteração.
      </p>
    </LegalPage>
  );
}
