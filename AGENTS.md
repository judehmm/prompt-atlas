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
- Content lives in src/data/content.ts as bilingual `{ en, ar }` records shaped like future Supabase rows; UI never hardcodes content. Why: swap to database later without touching components.
- UI strings live in src/lib/i18n.tsx; `useI18n()` sets `<html dir/lang>`. Use logical classes (ms/me/start/end) so RTL works.
- Favorites are in localStorage (src/lib/favorites.ts) until accounts exist.

- Shared site navigation and footer wrap the Outlet in the root layout; content routes render their own main. Why: keep navigation consistent on all pages.
- Library search and filters live in /explore URL parameters and use the content query helpers. Why: make filtered views shareable without duplicate data.
- Prompt and skill detail routes use stable content IDs and reject unknown IDs as not found. Why: keep deep links reliable.
- Mark AI-edit examples as demonstrations, and unverified previews as illustrative. Why: avoid claiming reproducible output or unverified provenance.
