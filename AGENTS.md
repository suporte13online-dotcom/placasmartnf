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

## Project architecture
- Keep the single commercial page at the index route with same-page section anchors; the catalogue and contact belong to one conversion journey.
- Serve original uploaded product photographs through asset pointers; every enquiry opens WhatsApp and records a private interest in Lovable Cloud without customer accounts or public read access.
- Resolve asset pointers through the shared media URL helper against the public Lovable origin so photos, posters and videos also load on external hosts without Lovable's asset proxy.
- Keep purchase terms in a shared browser-safe module used by the catalogue and conditions section, with concrete rule tests to prevent inconsistent commercial information.
- Smart cards use a separate anchored catalogue and card-specific WhatsApp helper; prefix stored card model names to distinguish them from plaques in the shared private interest inbox.
- Reuse the plaque-model video asset for the muted looping first-screen background; preserve its sizing and center its content with an inset on larger screens so it stays away from the page edge without moving text.
