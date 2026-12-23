import { useSyncExternalStore } from "react";

import { getMyVoice, setMyVoice, subscribeMyVoice, type VoiceGender } from "@/lib/speech";
import { cn } from "@/lib/utils";

const OPTIONS: { value: VoiceGender; label: string }[] = [
  { value: "feminina", label: "Feminina" },
  { value: "masculina", label: "Masculina" },
];

/** Seletor "minha voz": vale para as frases e para o seu lado do diálogo. */
export function VoicePicker() {
  const voice = useSyncExternalStore(subscribeMyVoice, getMyVoice, () => "feminina" as const);
  return (
    <div className="flex flex-wrap items-center gap-2" data-testid="voice-picker">
      <span className="text-sm font-medium text-muted-foreground">Minha voz:</span>
      <div className="inline-flex rounded-full border border-border bg-background p-0.5">
        {OPTIONS.map((option) => (
          <button
            key={option.value}
            type="button"
            aria-pressed={voice === option.value}
            onClick={() => setMyVoice(option.value)}
            className={cn(
              "h-9 cursor-pointer rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
              voice === option.value
                ? "bg-primary text-primary-foreground"
                : "text-foreground hover:bg-accent",
            )}
          >
            {option.label}
          </button>
        ))}
      </div>
    </div>
  );
}
