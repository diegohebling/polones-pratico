import { toast } from "sonner";

/** Lê o texto em voz alta com a voz polonesa do navegador. */
export function speakPolish(text: string) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    toast.error("Este navegador não consegue falar as frases em voz alta.");
    return;
  }
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "pl-PL";
  utterance.rate = 0.85;
  const voices = synth.getVoices();
  const voice = voices.find((v) => v.lang.toLowerCase().replace("_", "-").startsWith("pl"));
  if (voice) {
    utterance.voice = voice;
  } else if (voices.length > 0) {
    toast.message("Seu aparelho não tem voz em polonês instalada.", {
      description: "A pronúncia pode sair estranha. Use a pronúncia escrita como guia.",
    });
  }
  synth.cancel();
  synth.speak(utterance);
}

export async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    toast.success("Frase em polonês copiada");
  } catch {
    toast.error("Não foi possível copiar. Selecione o texto e copie manualmente.");
  }
}
