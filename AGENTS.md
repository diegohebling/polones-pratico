<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- Phrase content lives in `src/data/phrases.ts` as plain data (no React, no icons); category icons map by slug in `src/components/CategoryIcon.tsx`. Why: data stays testable and reusable.
- Favorites are browser-only (`src/lib/favorites.ts`, localStorage through `useSyncExternalStore`); no backend, no accounts. Why: the app must work without sign-in.
- Anything depending on the device (date, localStorage, speechSynthesis) runs after hydration or in event handlers. Why: pages are server-rendered.
- Premium is bought through the Stripe Payment Link in `src/lib/premium.ts`. Since 2026-12-22 the owner approved accounts: email+password login (`src/lib/auth-server.ts`, Cloudflare D1, free tiers) with Premium tied to the account, verified server-side against Stripe when `STRIPE_SECRET_KEY` is set; the device-local flag from `/premium-sucesso` stays as fallback, free phrases are never gated, and free use never requires login.
- Home-screen install is manifest-only (`public/manifest.webmanifest` + icons in `public/`); no service worker. Why: the owner wants install without risking stale or broken loading.
- Recently viewed phrases (`src/lib/recents.ts`) and the install hint flag are browser-only, like favorites. Why: no accounts, no backend.
