import { Smartphone, X } from "lucide-react";
import { useEffect, useState } from "react";

const KEY = "polones-pratico:aviso-instalar";

type Platform = "ios" | "android";

/** Dica de "adicionar à tela inicial": aparece no máximo uma vez por aparelho, só no celular. */
export function InstallHint() {
  const [platform, setPlatform] = useState<Platform | null>(null);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(KEY)) return;
      const nav = navigator as Navigator & { standalone?: boolean };
      if (window.matchMedia("(display-mode: standalone)").matches || nav.standalone === true) return;
      const ua = navigator.userAgent;
      const detected: Platform | null = /iphone|ipad|ipod/i.test(ua)
        ? "ios"
        : /android/i.test(ua)
          ? "android"
          : null;
      if (!detected) return;
      window.localStorage.setItem(KEY, "visto");
      setPlatform(detected);
    } catch {
      // sem armazenamento não dá para garantir "uma vez só", então não mostra
    }
  }, []);

  if (!platform) return null;

  return (
    <aside
      data-testid="install-hint"
      aria-label="Dica: adicionar à tela inicial"
      className="mt-6 grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-3 rounded-2xl border border-border bg-secondary p-4"
    >
      <span className="inline-flex size-9 items-center justify-center rounded-xl bg-card text-primary">
        <Smartphone className="size-5" aria-hidden="true" />
      </span>
      <p className="min-w-0 text-sm text-secondary-foreground">
        <strong className="block font-semibold">Deixe o app na tela inicial</strong>
        {platform === "ios"
          ? "No Safari, toque em Compartilhar e depois em “Adicionar à Tela de Início”."
          : "No menu do navegador (⋮), toque em “Adicionar à tela inicial” ou “Instalar app”."}
      </p>
      <button
        type="button"
        onClick={() => setPlatform(null)}
        aria-label="Fechar dica"
        className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
      >
        <X className="size-5" aria-hidden="true" />
      </button>
    </aside>
  );
}
