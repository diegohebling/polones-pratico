import type { Phrase } from "@/data/phrases";

export const APP_URL = "https://polones-pratico.lovable.app";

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

/** Usa o compartilhamento do aparelho quando existe; senão abre o WhatsApp com o texto pronto. */
export async function sharePhrase(phrase: Pick<Phrase, "pt" | "pl" | "pron">) {
  const text = shareText(phrase);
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
