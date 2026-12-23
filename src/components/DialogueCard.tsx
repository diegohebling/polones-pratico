import { ArrowRight, ListOrdered, RotateCcw, Volume2 } from "lucide-react";
import { useState } from "react";

import type { Dialogue } from "@/data/premium";
import { getMyVoice, oppositeVoice, speakPolish } from "@/lib/speech";
import { VoicePicker } from "./VoicePicker";
import { cn } from "@/lib/utils";

const pillClass =
  "inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring";

export function DialogueCard({ dialogue, badge }: { dialogue: Dialogue; badge?: string }) {
  // null mostra a conversa inteira; um número é o passo atual da conversa guiada.
  const [step, setStep] = useState<number | null>(null);
  const total = dialogue.lines.length;
  const guided = step !== null;
  const lines = guided ? dialogue.lines.slice(0, step + 1) : dialogue.lines;
  const finished = guided && step === total - 1;

  const voiceFor = (isYou: boolean) => {
    const mine = getMyVoice();
    return isYou ? mine : oppositeVoice(mine);
  };

  const goTo = (index: number) => {
    setStep(index);
    const line = dialogue.lines[index];
    if (line) speakPolish(line.pl, voiceFor(line.isYou));
  };

  return (
    <article
      data-testid="dialogue-card"
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft"
    >
      <header className="border-b border-border px-4 py-3">
        {badge ? (
          <span className="mb-1.5 inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
            {badge}
          </span>
        ) : null}
        <h3 className="font-display text-lg font-semibold">{dialogue.title}</h3>
        <p className="text-sm text-muted-foreground">{dialogue.situation}</p>
        <div className="mt-3">
          <VoicePicker />
        </div>
        <button
          type="button"
          onClick={() => (guided ? setStep(null) : goTo(0))}
          className={cn(pillClass, "mt-3 border border-border bg-background text-foreground hover:bg-accent")}
        >
          <ListOrdered className="size-4" aria-hidden="true" />
          {guided ? "Ver a conversa inteira" : "Conversa guiada, passo a passo"}
        </button>
      </header>

      {guided ? (
        <div className="px-4 pt-4" data-testid="dialogue-progress">
          <p className="text-xs font-medium text-muted-foreground" aria-live="polite">
            Passo {step + 1} de {total}
          </p>
          <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
            <div
              className="h-full rounded-full bg-primary transition-[width]"
              style={{ width: `${((step + 1) / total) * 100}%` }}
            />
          </div>
        </div>
      ) : null}

      <ol className="grid gap-3 p-4">
        {lines.map((line, i) => (
          <li
            key={line.id}
            className={cn(
              "grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3 rounded-xl p-3",
              line.isYou ? "bg-secondary" : "bg-muted",
              guided && i === step && "ring-2 ring-sun",
            )}
          >
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-leaf">
                {guided ? (line.isYou ? "Você responde" : `${line.speaker} diz`) : line.speaker}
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
              onClick={() => speakPolish(line.pl, voiceFor(line.isYou))}
              aria-label={`Ouvir: ${line.pl}`}
              className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full bg-card text-primary transition-colors hover:bg-accent focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
            >
              <Volume2 className="size-4" aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>

      {guided ? (
        <div className="px-4 pb-4">
          {finished ? (
            <button
              type="button"
              onClick={() => goTo(0)}
              className={cn(pillClass, "w-full border border-border bg-background text-foreground hover:bg-accent")}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Conversa concluída. Recomeçar
            </button>
          ) : (
            <button
              type="button"
              onClick={() => goTo(step + 1)}
              className={cn(pillClass, "h-12 w-full bg-primary text-primary-foreground hover:bg-primary/90")}
            >
              Próximo passo
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          )}
        </div>
      ) : null}
    </article>
  );
}
