import { Volume2, X } from "lucide-react";
import { useEffect, useRef } from "react";

import type { Phrase } from "@/data/phrases";
import { speakPolish } from "@/lib/speech";

/** Tela cheia com o polonês bem grande, para mostrar a outra pessoa. */
export function ShowMode({ phrase, onClose }: { phrase: Phrase; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mostrar para a pessoa"
      className="fixed inset-0 z-50 flex flex-col bg-hero text-primary-foreground"
    >
      <div className="flex items-center justify-between gap-3 px-4 pt-4">
        <span className="rounded-full bg-primary-foreground/10 px-3 py-1 text-xs font-medium tracking-wide uppercase">
          Mostre esta tela
        </span>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Fechar"
          className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-sun"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto px-6 py-6">
        <p
          lang="pl"
          data-testid="show-mode-polish"
          className="max-w-5xl text-center font-display leading-[1.08] font-medium text-balance wrap-break-word text-[clamp(2.5rem,11vw,6.5rem)]"
        >
          {phrase.pl}
        </p>
      </div>

      <div className="flex flex-col items-center gap-4 px-6 pb-8">
        <p className="text-center text-sm text-primary-foreground/75">
          {phrase.pt} · <span className="text-sun">{phrase.pron}</span>
        </p>
        <button
          type="button"
          onClick={() => speakPolish(phrase.pl)}
          className="inline-flex h-12 cursor-pointer items-center gap-2 rounded-full bg-sun px-6 font-medium text-sun-foreground transition-opacity hover:opacity-90 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary-foreground"
        >
          <Volume2 className="size-5" aria-hidden="true" />
          Ouvir em polonês
        </button>
      </div>
    </div>
  );
}
