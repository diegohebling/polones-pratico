import { toast } from "sonner";

import { FREE_AUDIO_HASHES, PREMIUM_AUDIO_HASHES } from "@/data/audio-manifest";

export type VoiceGender = "feminina" | "masculina";

const VOICE_KEY = "polones-minha-voz";
const VOICE_EVENT = "polones-voz-mudou";

/** Voz escolhida pela pessoa para falar as frases dela ("minha voz"). */
export function getMyVoice(): VoiceGender {
  if (typeof window === "undefined") return "feminina";
  return window.localStorage.getItem(VOICE_KEY) === "masculina" ? "masculina" : "feminina";
}

export function setMyVoice(voice: VoiceGender) {
  window.localStorage.setItem(VOICE_KEY, voice);
  window.dispatchEvent(new Event(VOICE_EVENT));
}

export function subscribeMyVoice(onChange: () => void): () => void {
  window.addEventListener(VOICE_EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(VOICE_EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

export function oppositeVoice(voice: VoiceGender): VoiceGender {
  return voice === "feminina" ? "masculina" : "feminina";
}

/** cyrb53 do texto; precisa bater com scripts/gerar-audios.py. */
export function audioHash(text: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < text.length; i++) {
    const ch = text.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, "0");
}

let currentAudio: HTMLAudioElement | null = null;

function stopCurrent() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio = null;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

/**
 * Lê o texto em voz alta com áudio pré-gravado em voz humana (Piper):
 * feminina (Gosia) ou masculina (Darkman). Frases grátis são arquivos
 * públicos; Premium vem da rota /api/audio, que confere a conta paga.
 * Se o áudio faltar ou o acesso não liberar, cai para a voz do aparelho.
 */
export function speakPolish(text: string, voice: VoiceGender = getMyVoice()) {
  if (typeof window === "undefined") return;
  stopCurrent();
  const hash = audioHash(text);
  const letter = voice === "feminina" ? "f" : "m";
  const url = FREE_AUDIO_HASHES.has(hash)
    ? `/audio/${letter}/${hash}.mp3`
    : PREMIUM_AUDIO_HASHES.has(hash)
      ? `/api/audio/${letter}/${hash}.mp3`
      : null;
  if (!url) {
    speakWithDeviceVoice(text, voice);
    return;
  }
  const audio = new Audio(url);
  currentAudio = audio;
  const fallback = () => {
    if (currentAudio === audio) currentAudio = null;
    speakWithDeviceVoice(text, voice);
  };
  audio.addEventListener("error", fallback);
  void audio.play().catch(fallback);
}

const FEMALE_VOICE_NAMES = ["zosia", "zofia", "ewa", "gosia", "agnieszka", "paulina"];
const MALE_VOICE_NAMES = ["krzysztof", "marek", "jacek", "jan", "piotr"];

/** Reserva: voz polonesa do aparelho, preferindo vozes naturais e o gênero pedido. */
function speakWithDeviceVoice(text: string, voice: VoiceGender) {
  if (!("speechSynthesis" in window)) {
    toast.error("Este navegador não consegue falar as frases em voz alta.");
    return;
  }
  const synth = window.speechSynthesis;
  const utterance = new SpeechSynthesisUtterance(
    text.replace(/\.\.\./g, "").replace(/ \/ /g, ", "),
  );
  utterance.lang = "pl-PL";
  utterance.rate = 0.92;
  const polish = synth
    .getVoices()
    .filter((v) => v.lang.toLowerCase().replace("_", "-").startsWith("pl"));
  const names = voice === "feminina" ? FEMALE_VOICE_NAMES : MALE_VOICE_NAMES;
  const natural = (v: SpeechSynthesisVoice) =>
    /natural|neural|online|enhanced|premium|google/i.test(v.name);
  const chosen =
    polish.find((v) => natural(v) && names.some((n) => v.name.toLowerCase().includes(n))) ??
    polish.find((v) => names.some((n) => v.name.toLowerCase().includes(n))) ??
    polish.find(natural) ??
    polish[0];
  if (chosen) {
    utterance.voice = chosen;
    // Sem voz do gênero pedido no aparelho, o tom diferencia quem fala.
    const matchesGender = names.some((n) => chosen.name.toLowerCase().includes(n));
    if (!matchesGender) utterance.pitch = voice === "feminina" ? 1.15 : 0.85;
  } else if (synth.getVoices().length > 0) {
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
