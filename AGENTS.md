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
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## NaTAA project rules
- Portability: the app must run without Lovable; use the user's own Supabase project (env vars in .env.example), never Lovable Cloud. Why: user requires independent deployment.
- Navigation data (7 tabs + sub tabs) lives in src/lib/navigation.ts; header reads it. Why: content is supplied step by step.
- All seven dropdowns share MenuPanel, with a single active section managed by SiteHeader; category clicks select placeholders without navigating. Why: consistent accessible interactions while real pages are not yet supplied.
- Desktop header: logo centred on the viewport via symmetric grid; Visit button sits absolutely in the right gutter so it never shifts the logo. Why: user's alignment requirement.
- Every photo gets a visible credit line beneath it. Why: compulsory per user.
