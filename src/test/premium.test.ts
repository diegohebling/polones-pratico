import { beforeEach, describe, expect, it } from "vitest";

import { allPhrases } from "@/data/phrases";
import { premiumDialogues, premiumPhrases } from "@/data/premium";
import { activatePremium, isPremiumActive, PREMIUM_BUY_URL } from "@/lib/premium";

describe("premium", () => {
  beforeEach(() => window.localStorage.clear());

  it("o botão de compra usa o link de pagamento da Stripe", () => {
    expect(PREMIUM_BUY_URL).toBe("https://buy.stripe.com/dRmaEX4i833N0PygPJ6Na00");
  });

  it("as 144 frases gratuitas continuam fora do Premium", () => {
    expect(allPhrases).toHaveLength(144);
    const freeIds = new Set(allPhrases.map((p) => p.id));
    const freePolish = new Set(allPhrases.map((p) => p.pl));
    for (const p of premiumPhrases) {
      expect(freeIds.has(p.id), p.id).toBe(false);
      expect(freePolish.has(p.pl), p.pl).toBe(false);
    }
  });

  it("o conteúdo Premium tem frases e diálogos completos", () => {
    expect(premiumPhrases.length).toBeGreaterThan(0);
    for (const p of premiumPhrases) expect(p.pt && p.pl && p.pron, p.id).toBeTruthy();
    expect(premiumDialogues.length).toBeGreaterThan(0);
    for (const line of premiumDialogues.flatMap((d) => d.lines)) {
      expect(line.pt && line.pl && line.pron, line.id).toBeTruthy();
    }
  });

  it("o Premium só fica ativo no aparelho depois da ativação", () => {
    expect(isPremiumActive()).toBe(false);
    expect(activatePremium()).toBe(true);
    expect(isPremiumActive()).toBe(true);
  });
});
