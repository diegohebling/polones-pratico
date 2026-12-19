import { createFileRoute, Link } from "@tanstack/react-router";

import { ContactNote, LegalPage } from "@/components/LegalPage";

const description = "Privacidade no Polonês Prático: sem conta, favoritos e Premium guardados só no aparelho, pagamento pela Stripe.";

export const Route = createFileRoute("/privacidade")({
  head: () => ({
    meta: [
      { title: "Privacidade — Polonês Prático" },
      { name: "description", content: description },
      { property: "og:title", content: "Privacidade — Polonês Prático" },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage title="Privacidade">
      <h2>Sem conta e sem cadastro</h2>
      <p>
        O Polonês Prático não tem login e não pede nome, e-mail ou telefone dentro do app.
      </p>

      <h2>O que fica guardado no seu aparelho</h2>
      <ul>
        <li>As frases que você marcou como favoritas.</li>
        <li>A marca de que o Premium está ativo neste aparelho.</li>
      </ul>
      <p>
        Essas informações ficam no armazenamento do seu navegador e não são enviadas para nós.
        Apagar os dados do navegador apaga as duas.
      </p>

      <h2>Pagamento do Premium</h2>
      <p>
        O Premium custa 29 zł, em pagamento único, sem assinatura. O pagamento é feito na página
        da Stripe, com BLIK, cartão ou Apple Pay. Os dados que você informa lá (como e-mail e
        dados do meio de pagamento) são recebidos e tratados pela Stripe; o app não recebe nem
        guarda dados de cartão. O responsável pelo Polonês Prático vê, no painel da Stripe, os
        dados da compra necessários para o recibo e para pedidos de reembolso. A{" "}
        <a href="https://stripe.com/privacy" target="_blank" rel="noreferrer">
          política de privacidade da Stripe
        </a>{" "}
        explica como ela trata esses dados.
      </p>
      <p>
        Depois do pagamento, a página de confirmação ativa o Premium no aparelho usado. Essa
        ativação é só a marca guardada no navegador, descrita acima.
      </p>

      <h2>Áudio das frases</h2>
      <p>
        O botão de ouvir usa a voz do seu navegador ou aparelho. Em alguns navegadores, a voz é
        gerada por um serviço online do próprio fabricante do navegador, que nesse caso recebe o
        texto da frase a ser falada.
      </p>

      <h2>Fontes</h2>
      <p>
        As letras do site são carregadas do Google Fonts. Para isso, o seu navegador faz um pedido
        aos servidores do Google, que recebem o seu endereço IP, como em qualquer acesso a um site.
      </p>

      <h2>Estatísticas de visita</h2>
      <p>
        O site usa as estatísticas de visita da Lovable, a plataforma onde ele está hospedado.
        Elas não usam cookies, não guardam nada no seu aparelho, não mantêm endereços IP e não
        identificam quem visita. A Lovable coleta esses dados para nós. A{" "}
        <a href="https://lovable.dev/privacy" target="_blank" rel="noreferrer">
          política de privacidade da Lovable
        </a>{" "}
        explica como ela trata esses dados.
      </p>
      <p>
        O que é registrado: as páginas visitadas, de onde o visitante veio, país, navegador,
        sistema operacional e tipo de aparelho, quanto tempo fica, a velocidade de carregamento das
        páginas, erros e os cliques em botões e links. Os dados detalhados são mantidos por 90
        dias e os resumos diários por um ano.
      </p>
      <p>
        Registramos cliques para todos os visitantes, a menos que o seu navegador envie o sinal
        Global Privacy Control. Contamos estatísticas básicas de visita para todos os visitantes:
        páginas visitadas, tempo na página, velocidade e erros. Isso não usa cookies e não
        identifica você.
      </p>

      <h2>Cookie da hospedagem</h2>
      <p>
        O nosso provedor de hospedagem define um cookie estritamente necessário. Ele garante que
        todas as páginas que você carrega venham da mesma versão do site. Ele não contém
        informações sobre você e expira em até 7 dias.
      </p>

      <h2>Ajuda e contato</h2>
      <ContactNote />

      <p>
        Veja também os <Link to="/termos">Termos de Uso</Link> e a página de{" "}
        <Link to="/reembolso">Reembolso</Link>.
      </p>
    </LegalPage>
  );
}
