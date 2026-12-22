import { createFileRoute, Link } from "@tanstack/react-router";
import { Crown, Play } from "lucide-react";

import { GoldLock } from "@/components/LockedPhraseList";
import { appVideos, type AppVideo } from "@/data/videos";
import { usePremium } from "@/lib/premium";
import { APP_URL } from "@/lib/share";

const title = "Vídeos de polonês para brasileiros — Polonês Prático";
const description =
  "Vídeos curtos com frases reais em polonês para brasileiros na Polônia: farmácia, transporte, mercado e trabalho, com tradução.";

export const Route = createFileRoute("/videos")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: `${APP_URL}/videos` },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: `${APP_URL}/videos` }],
  }),
  component: VideosPage,
});

function VideoEmbed({ video }: { video: AppVideo }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-soft">
      <div className="aspect-[9/16] max-h-[560px] w-full bg-black">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}`}
          title={video.title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
      <div className="px-4 py-3">
        <span className="inline-flex rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-secondary-foreground">
          {video.free ? "Amostra grátis" : "Premium"}
        </span>
        <h2 className="mt-1.5 font-display text-lg font-semibold">{video.title}</h2>
        <p lang="pl" className="mt-0.5 font-medium text-foreground">
          {video.phrasePl}
        </p>
        <p className="text-sm text-muted-foreground">{video.phrasePt}</p>
      </div>
    </div>
  );
}

function LockedVideo({ video }: { video: AppVideo }) {
  return (
    <Link
      to="/premium"
      data-testid="locked-video"
      aria-label={`Vídeo Premium bloqueado: ${video.title}. Ver o Premium`}
      className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-sun bg-card px-4 py-4 shadow-soft transition-colors hover:bg-sun-soft focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="min-w-0">
        <span className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-gold uppercase">
          <Play className="size-3.5" aria-hidden="true" />
          Vídeo Premium
        </span>
        <span className="mt-1 block font-display text-lg font-semibold text-foreground">
          {video.title}
        </span>
        <span className="block text-sm text-muted-foreground">{video.phrasePt}</span>
        <span
          aria-hidden="true"
          className="mt-1 block font-display text-lg font-medium text-foreground blur-[5px] select-none"
        >
          {video.phrasePl}
        </span>
      </span>
      <GoldLock />
    </Link>
  );
}

function VideosPage() {
  const premium = usePremium();

  return (
    <main className="mx-auto max-w-3xl px-4 pt-8">
      <h1 className="font-display text-3xl font-semibold">Vídeos</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Frases reais em vídeo curto, do jeito que acontece na Polônia. As amostras são grátis; o
        resto abre com o Premium.
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {appVideos.map((video) =>
          video.free || premium ? (
            <VideoEmbed key={video.id} video={video} />
          ) : (
            <LockedVideo key={video.id} video={video} />
          ),
        )}
      </div>

      {!premium ? (
        <Link
          to="/premium"
          className="mt-8 flex items-center justify-center gap-2 rounded-2xl border border-sun bg-sun-soft px-5 py-4 text-center font-semibold text-sun-foreground transition-colors hover:bg-sun/30 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring"
        >
          <Crown className="size-5 shrink-0" aria-hidden="true" />
          Desbloquear todos os vídeos com o Premium, 29 zł uma vez
        </Link>
      ) : null}
    </main>
  );
}
