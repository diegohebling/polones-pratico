import { beforeEach, describe, expect, it } from "vitest";

import { getCategory, quickSituations } from "@/data/phrases";
import { addRecent, MAX_RECENTS, readRecents } from "@/lib/recents";
import { APP_URL, shareText, whatsappShareUrl } from "@/lib/share";

describe("compartilhar frase", () => {
  const phrase = { pt: "Obrigado", pl: "Dziękuję", pron: "djen-KU-ie" };

  it("o texto leva o polonês, a tradução e o endereço do app", () => {
    const text = shareText(phrase);
    expect(text).toContain("Dziękuję");
    expect(text).toContain("Obrigado");
    expect(text).toContain("https://polones-pratico.lovable.app");
    expect(APP_URL).toBe("https://polones-pratico.lovable.app");
  });

  it("o link do WhatsApp carrega o texto pronto", () => {
    const url = new URL(whatsappShareUrl(shareText(phrase)));
    expect(url.origin + url.pathname).toBe("https://wa.me/");
    expect(url.searchParams.get("text")).toBe(shareText(phrase));
  });
});

describe("vistos recentemente", () => {
  beforeEach(() => window.localStorage.clear());

  it("guarda as últimas frases, a mais recente primeiro, sem repetir e com limite", () => {
    addRecent("a");
    addRecent("b");
    addRecent("a");
    expect(readRecents()).toEqual(["a", "b"]);
    for (let i = 0; i < MAX_RECENTS + 3; i++) addRecent(`x${i}`);
    expect(readRecents()).toHaveLength(MAX_RECENTS);
    expect(readRecents()[0]).toBe(`x${MAX_RECENTS + 2}`);
    expect(JSON.parse(window.localStorage.getItem("polones-pratico:recentes") ?? "[]")).toEqual(
      readRecents(),
    );
  });
});

describe("botões rápidos da tela inicial", () => {
  it("cada situação abre uma categoria gratuita que existe", () => {
    expect(quickSituations.map((s) => s.label)).toEqual([
      "Tram e ônibus",
      "Mercado",
      "Farmácia e médico",
      "Trabalho",
      "Repartição e documentos",
      "Emergência",
    ]);
    for (const s of quickSituations) expect(getCategory(s.slug), s.slug).toBeDefined();
  });
});
