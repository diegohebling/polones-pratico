import { useCallback, useState } from "react";

import { getCategory, type Phrase } from "@/data/phrases";
import { getPremiumCategory } from "@/data/premium";
import { useFavorites } from "@/lib/favorites";

import { PhraseCard } from "./PhraseCard";
import { ShowMode } from "./ShowMode";
import { VoicePicker } from "./VoicePicker";

export function PhraseList({
  phrases,
  showCategory = false,
}: {
  phrases: readonly Phrase[];
  showCategory?: boolean;
}) {
  const favorites = useFavorites();
  const [shown, setShown] = useState<Phrase | null>(null);
  const close = useCallback(() => setShown(null), []);

  return (
    <>
      <div className="mb-3">
        <VoicePicker />
      </div>
      <ul className="grid gap-3">
        {phrases.map((phrase) => {
          const categoryName = showCategory
            ? (getCategory(phrase.categorySlug)?.name ??
              getPremiumCategory(phrase.categorySlug)?.name)
            : undefined;
          return (
            <li key={phrase.id}>
              <PhraseCard
                phrase={phrase}
                isFavorite={favorites.includes(phrase.id)}
                onShow={setShown}
                {...(categoryName ? { categoryName } : {})}
              />
            </li>
          );
        })}
      </ul>
      {shown ? <ShowMode phrase={shown} onClose={close} /> : null}
    </>
  );
}
