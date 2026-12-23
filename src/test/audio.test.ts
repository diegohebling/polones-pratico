import { describe, expect, it } from "vitest";

import { FREE_AUDIO_HASHES, PREMIUM_AUDIO_HASHES } from "@/data/audio-manifest";
import { allPhrases } from "@/data/phrases";
import { premiumDialogues, premiumPhrases, SAMPLE_DIALOGUE_ID } from "@/data/premium";
import { handleAudioRequest } from "@/lib/audio-server";
import { audioHash, oppositeVoice } from "@/lib/speech";

const kv = { get: async () => new Uint8Array([1, 2, 3]).buffer };
const premiumHash = [...PREMIUM_AUDIO_HASHES][0] as string;

describe("áudios das vozes", () => {
  it("toda frase e linha de diálogo tem áudio na voz certa de acesso", () => {
    for (const phrase of allPhrases) {
      expect(FREE_AUDIO_HASHES.has(audioHash(phrase.pl)), phrase.pl).toBe(true);
    }
    const sample = premiumDialogues.find((d) => d.id === SAMPLE_DIALOGUE_ID);
    for (const line of sample?.lines ?? []) {
      expect(FREE_AUDIO_HASHES.has(audioHash(line.pl)), line.pl).toBe(true);
    }
    for (const phrase of premiumPhrases) {
      const hash = audioHash(phrase.pl);
      expect(FREE_AUDIO_HASHES.has(hash) || PREMIUM_AUDIO_HASHES.has(hash), phrase.pl).toBe(true);
    }
    for (const dialogue of premiumDialogues.filter((d) => d.id !== SAMPLE_DIALOGUE_ID)) {
      for (const line of dialogue.lines) {
        const hash = audioHash(line.pl);
        expect(FREE_AUDIO_HASHES.has(hash) || PREMIUM_AUDIO_HASHES.has(hash), line.pl).toBe(true);
      }
    }
  });

  it("interlocutor usa a voz oposta", () => {
    expect(oppositeVoice("feminina")).toBe("masculina");
    expect(oppositeVoice("masculina")).toBe("feminina");
  });

  it("áudio Premium sem login não abre", async () => {
    const res = await handleAudioRequest(
      new Request(`https://polonespratico.pl/api/audio/f/${premiumHash}.mp3`),
      { AUDIOS: kv },
    );
    expect(res.status).toBe(401);
  });

  it("hash fora do Premium não abre pela rota", async () => {
    const freeHash = [...FREE_AUDIO_HASHES][0] as string;
    const res = await handleAudioRequest(
      new Request(`https://polonespratico.pl/api/audio/m/${freeHash}.mp3`),
      { AUDIOS: kv },
    );
    expect(res.status).toBe(404);
  });
});
