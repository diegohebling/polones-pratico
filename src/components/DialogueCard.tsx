import { Volume2 } from "lucide-react";

import type { Dialogue } from "@/data/premium";
import { speakPolish } from "@/lib/speech";
import { cn } from "@/lib/utils";

export function DialogueCard({ dialogue }: { dialogue: Dialogue }) {
  return (
    <article
      data-testid="dialogue-card"
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
    >
      <header className="border-b border-border px-4 py-3">
        <h3 className="font-display text-lg font-semibold">{dialogue.title}</h3>
        <p className="text-sm text-muted-foreground">{dialogue.situation}</p>
      </header>
      <ol className="grid gap-3 p-4">
        {dialogue.lines.map((line) => (
          <li
            key={line.id}
            className={cn(
              "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-xl p-3",
              line.isYou ? "bg-secondary" : "bg-muted",
            )}
          >
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-leaf">
                {line.speaker}
              </p>
              <p lang="pl" className="mt-0.5 font-display text-lg leading-snug font-medium">
                {line.pl}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">{line.pt}</p>
              <p className="mt-1.5 inline-block rounded-md bg-sun-soft px-2 py-1 text-sm text-sun-foreground">
                <span className="sr-only">Pronúncia: </span>
                {line.pron}
              </p>
            </div>
            <button
              type="button"
              onClick={() => speakPolish(line.pl)}
              aria-label={`Ouvir: ${line.pl}`}
              className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-card text-primary transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Volume2 className="size-4" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>
    </article>
  );
}
