import type { Phrase } from "@/data/phrases";

export const APP_URL = "https://polonespratico.pl";

/** Texto pronto para enviar: polonês, tradução, pronúncia e o endereço do app. */
export function shareText(phrase: Pick<Phrase, "pt" | "pl" | "pron">): string {
  return [
    `Em polonês: ${phrase.pl}`,
    `Em português: ${phrase.pt}`,
    `Pronúncia: ${phrase.pron}`,
    "",
    `Mais frases prontas em polonês para brasileiros: ${APP_URL}`,
  ].join("\n");
}

export function whatsappShareUrl(text: string): string {
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}

/** Texto para indicar o app a outra pessoa. */
export function appShareText(freeCount: number): string {
  return [
    "Estou usando o Polonês Prático: frases prontas em polonês com pronúncia para brasileiro ler e áudio.",
    `São ${freeCount} frases grátis para médico, mercado, transporte, trabalho e documentos na Polônia.`,
    "",
    APP_URL,
  ].join("\n");
}

/** Usa o compartilhamento do aparelho quando existe; senão abre o WhatsApp com o texto pronto. */
async function shareOrWhatsapp(text: string) {
  if (typeof navigator.share === "function") {
    try {
      await navigator.share({ text });
      return;
    } catch (error) {
      // a pessoa fechou a janela de compartilhar: não é erro
      if (error instanceof DOMException && error.name === "AbortError") return;
    }
  }
  window.open(whatsappShareUrl(text), "_blank", "noopener,noreferrer");
}

export function sharePhrase(phrase: Pick<Phrase, "pt" | "pl" | "pron">) {
  return shareOrWhatsapp(shareText(phrase));
}

export function shareApp(freeCount: number) {
  return shareOrWhatsapp(appShareText(freeCount));
}

/** Texto pronto para indicar o Premium no WhatsApp, com o total verdadeiro de frases. */
export function premiumShareText(totalCount: number, freeCount: number): string {
  return [
    `Polonês Prático: ${totalCount} frases em polonês para brasileiros na Polônia, com pronúncia para brasileiro ler e áudio.`,
    `São ${freeCount} frases grátis e o Premium completo custa 29 zł, pagamento único.`,
    "",
    APP_URL,
  ].join("\n");
}

export function sharePremium(totalCount: number, freeCount: number) {
  return shareOrWhatsapp(premiumShareText(totalCount, freeCount));
}
