import { Link, useLocation } from "@tanstack/react-router";
import { Crown, Heart, House, Lock, Play, UserRound, X } from "lucide-react";
import { useEffect, useState } from "react";

import { usePremium } from "@/lib/premium";
import { cn } from "@/lib/utils";

import { LegalLinks } from "./LegalPage";

const nav = [
  { to: "/", label: "Início", icon: House, exact: true },
  { to: "/favoritos", label: "Favoritos", icon: Heart, exact: false },
  { to: "/videos", label: "Vídeos", icon: Play, exact: false },
  { to: "/premium", label: "Premium", icon: Crown, exact: false },
] as const;

export function SiteHeader() {
  const premium = usePremium();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto grid h-14 max-w-3xl grid-cols-[minmax(0,1fr)_auto_auto] items-center gap-2 px-4 md:grid-cols-[minmax(0,1fr)_auto_auto_auto] md:gap-3">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <img src="/favicon.svg" alt="" width={28} height={28} className="size-7 shrink-0" />
          <span className="truncate font-display text-lg font-semibold text-foreground">
            Polonês Prático
          </span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {nav
            .filter((item) => item.to !== "/premium")
            .map((item) => (
              <Link
                key={item.to}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
                activeProps={{ className: "bg-secondary text-secondary-foreground" }}
              >
                {item.label}
              </Link>
            ))}
        </nav>
        <Link
          to="/conta"
          aria-label="Minha conta"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full border border-border px-3 text-xs font-semibold transition-colors hover:bg-accent"
        >
          <UserRound className="size-3.5" aria-hidden="true" />
          Conta
        </Link>
        <Link
          to={premium ? "/premium-conteudo" : "/premium"}
          data-testid="premium-badge"
          aria-label={
            premium ? "Premium ativo: abrir conteúdo Premium" : "Premium bloqueado: ver o Premium"
          }
          className={cn(
            "inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring",
            premium
              ? "bg-sun text-sun-foreground"
              : "border border-sun bg-sun-soft text-gold hover:bg-sun/40",
          )}
        >
          {premium ? (
            <Crown className="size-3.5" aria-hidden="true" />
          ) : (
            <Lock className="size-3.5" aria-hidden="true" />
          )}
          Premium
        </Link>
      </div>
    </header>
  );
}

const BAR_KEY = "polones-pratico:barra-premium";

/** Convite discreto acima da navegação do celular; some para quem é Premium ou fechou nesta sessão. */
function PremiumBar() {
  const premium = usePremium();
  const pathname = useLocation({ select: (l) => l.pathname });
  // Começa escondida: a sessão só pode ser lida no navegador.
  const [dismissed, setDismissed] = useState(true);

  useEffect(() => {
    try {
      setDismissed(window.sessionStorage.getItem(BAR_KEY) === "fechada");
    } catch {
      setDismissed(false);
    }
  }, []);

  if (premium || dismissed || pathname.startsWith("/premium")) return null;

  return (
    <div
      data-testid="premium-bar"
      className="grid grid-cols-[minmax(0,1fr)_auto] items-center border-b border-sun bg-sun-soft pl-4"
    >
      <Link
        to="/premium"
        className="flex min-h-11 min-w-0 items-center gap-2 text-sm font-semibold text-sun-foreground"
      >
        <Crown className="size-4 shrink-0" aria-hidden="true" />
        <span className="truncate">Ver Premium, 29 zł uma vez</span>
      </Link>
      <button
        type="button"
        aria-label="Fechar aviso do Premium"
        onClick={() => {
          setDismissed(true);
          try {
            window.sessionStorage.setItem(BAR_KEY, "fechada");
          } catch {
            // sem armazenamento, o aviso volta na próxima página
          }
        }}
        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center text-sun-foreground/70 hover:text-sun-foreground focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <X className="size-4" aria-hidden="true" />
      </button>
    </div>
  );
}

export function BottomNav() {
  return (
    <nav
      aria-label="Navegação inferior"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <PremiumBar />
      <div className="mx-auto grid max-w-3xl grid-cols-4">
        {nav.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.exact }}
            className="flex flex-col items-center gap-0.5 py-2.5 text-xs font-medium text-muted-foreground"
            activeProps={{ className: "text-primary" }}
          >
            <item.icon className="size-5" aria-hidden="true" />
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}

export function SiteFooter() {
  return (
    <footer className="mx-auto max-w-3xl px-4 pt-10 pb-40 text-center text-xs leading-relaxed text-muted-foreground md:pb-10">
      <p>Polonês Prático para Brasileiros</p>
      <p className="mt-1">
        Ferramenta automática, sem atendimento humano. As pronúncias são aproximadas e os favoritos
        ficam salvos só neste navegador.
      </p>
      <LegalLinks className="mt-3" />
    </footer>
  );
}
