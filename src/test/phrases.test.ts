import { describe, expect, it } from "vitest";
import { allPhrases, categories, phraseOfTheDay, searchPhrases } from "@/data/phrases";

describe("frases", () => {
  it("tem as 10 categorias, cada uma com pelo menos 12 frases completas", () => {
    expect(categories).toHaveLength(10);
    for (const c of categories) {
      expect(c.phrases.length, c.name).toBeGreaterThanOrEqual(12);
      for (const p of c.phrases) {
        expect(p.pt && p.pl && p.pron, p.id).toBeTruthy();
      }
    }
    expect(new Set(allPhrases.map((p) => p.id)).size).toBe(allPhrases.length);
  });

  it("busca por palavra em português, com ou sem acento", () => {
    const pls = searchPhrases("farmacia").map((p) => p.pl);
    expect(pls).toContain("Gdzie jest najbliższa apteka?");
    expect(searchPhrases("FARMÁCIA").map((p) => p.pl)).toEqual(pls);
  });

  it("busca por palavra em polonês, com ou sem sinais", () => {
    expect(searchPhrases("apteka").map((p) => p.pt)).toContain("Onde fica a farmácia mais próxima?");
    expect(searchPhrases("dziekuje").map((p) => p.pl)).toContain("Dziękuję");
    expect(searchPhrases("glowa").map((p) => p.pl)).toContain("Boli mnie głowa.");
  });

  it("busca vazia ou sem resultado devolve lista vazia", () => {
    expect(searchPhrases("   ")).toEqual([]);
    expect(searchPhrases("xyzxyz")).toEqual([]);
  });

  it("a frase do dia é a mesma no dia e muda no dia seguinte", () => {
    const a = phraseOfTheDay(new Date(2026, 11, 18, 8));
    expect(phraseOfTheDay(new Date(2026, 11, 18, 23))).toBe(a);
    expect(phraseOfTheDay(new Date(2026, 11, 19, 8))).not.toBe(a);
  });
});
