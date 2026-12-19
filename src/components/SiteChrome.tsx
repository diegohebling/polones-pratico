import { Link } from "@tanstack/react-router";
import { Crown, Heart, House } from "lucide-react";

import { LegalLinks } from "./LegalPage";

const nav = [
  { to: "/", label: "Início", icon: House, exact: true },
  { to: "/favoritos", label: "Favoritos", icon: Heart, exact: false },
  { to: "/premium", label: "Premium", icon: Crown, exact: false },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between gap-4 px-4">
        <Link to="/" className="flex min-w-0 items-center gap-2.5">
          <img src="/favicon.svg" alt="" width={28} height={28} className="size-7 shrink-0" />
          <span className="truncate font-display text-lg font-semibold text-foreground">
            Polonês Prático
          </span>
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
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
      </div>
    </header>
  );
}

export function BottomNav() {
  return (
    <nav
      aria-label="Navegação inferior"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-border bg-background/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-3">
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
    <footer className="mx-auto max-w-3xl px-4 pt-10 pb-28 text-center text-xs leading-relaxed text-muted-foreground md:pb-10">
      <p>Polonês Prático para Brasileiros</p>
      <p className="mt-1">
        Ferramenta automática, sem atendimento humano. As pronúncias são aproximadas e os favoritos
        ficam salvos só neste navegador.
      </p>
      <LegalLinks className="mt-3" />
    </footer>
  );
}
