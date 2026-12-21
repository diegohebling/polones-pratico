import { Copy, Heart, Maximize2, Share2, Volume2 } from "lucide-react";
import { toast } from "sonner";

import type { Phrase } from "@/data/phrases";
import { toggleFavorite } from "@/lib/favorites";
import { addRecent } from "@/lib/recents";
import { sharePhrase } from "@/lib/share";
import { copyText, speakPolish } from "@/lib/speech";
import { cn } from "@/lib/utils";

const actionClass =
  "inline-flex h-14 min-w-0 flex-1 cursor-pointer flex-col items-center justify-center gap-1 rounded-lg text-xs font-medium text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-5 [&_svg]:shrink-0";

export function PhraseCard({
  phrase,
  isFavorite,
  onShow,
  categoryName,
}: {
  phrase: Phrase;
  isFavorite: boolean;
  onShow: (phrase: Phrase) => void;
  categoryName?: string;
}) {
  return (
    <article
      data-testid="phrase-card"
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
    >
      <button
        type="button"
        onClick={() => {
          addRecent(phrase.id);
          onShow(phrase);
        }}
        aria-label={`Mostrar em tela cheia: ${phrase.pl}`}
        className="group grid w-full cursor-pointer grid-cols-[minmax(0,1fr)_auto] gap-3 px-4 pt-4 pb-3 text-left focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <span className="min-w-0">
          {categoryName ? (
            <span className="mb-1 block text-xs font-medium uppercase tracking-wide text-leaf">
              {categoryName}
            </span>
          ) : null}
          <span className="block text-sm text-muted-foreground">{phrase.pt}</span>
          <span
            lang="pl"
            className="mt-1 block font-display text-2xl leading-snug font-medium text-foreground"
          >
            {phrase.pl}
          </span>
          <span className="mt-2 inline-block rounded-md bg-sun-soft px-2 py-1 text-sm text-sun-foreground">
            <span className="sr-only">Pronúncia: </span>
            {phrase.pron}
          </span>
        </span>
        <Maximize2
          aria-hidden="true"
          className="mt-1 size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary"
        />
      </button>
      <div className="flex gap-1 border-t border-border px-2 py-1.5">
        <button
          type="button"
          className={actionClass}
          onClick={() => {
            addRecent(phrase.id);
            speakPolish(phrase.pl);
          }}
        >
          <Volume2 aria-hidden="true" />
          Ouvir
        </button>
        <button type="button" className={actionClass} onClick={() => void copyText(phrase.pl)}>
          <Copy aria-hidden="true" />
          Copiar
        </button>
        <button type="button" className={actionClass} onClick={() => void sharePhrase(phrase)}>
          <Share2 aria-hidden="true" />
          Compartilhar
        </button>
        <button
          type="button"
          aria-pressed={isFavorite}
          className={actionClass}
          onClick={() => {
            const added = toggleFavorite(phrase.id);
            toast(added ? "Salva nos favoritos" : "Removida dos favoritos");
          }}
        >
          <Heart
            aria-hidden="true"
            className={cn(isFavorite && "fill-sun text-sun-foreground")}
          />
          {isFavorite ? "Favorita" : "Favoritar"}
        </button>
      </div>
    </article>
  );
}
