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

- Keep lesson video configuration in `src/lib/video.ts` and reference a Lovable Asset pointer; this gives the shared player one CDN-hosted video without storing binaries in the repository.
- Render the complete lesson on the index route and redirect the legacy lesson URL to it; this preserves existing links without maintaining duplicate content pages.
- Keep interactive lesson visuals in a browser-safe shared component and their mathematical logic in a pure module; this allows independent validation without changing the lesson or video setup.
- Scope scroll-driven presentation to ScrollScene with IntersectionObserver and requestAnimationFrame; this keeps repeated reveals lightweight, readable without JavaScript, and disabled for reduced-motion preferences.
- Mount the interactive vector mascot as a fixed edge overlay whose vertical position follows reading progress set by ScrollScene; this lets it travel with scrolling without adding another scroll listener.
- Reuse RobotIllustration for inline section tutors and the floating chat launcher; ScrollScene controls guide motion and topic events so no extra scroll listener is needed.
- Keep tutor inference in a validated public server function with the Lovable AI Gateway SDK; chat history stays in component state and prompts and credentials never enter browser code.
- Keep the unlisted lesson as a separate noindex route without inbound navigation links; it remains accessible by URL, not access-controlled.
- Keep CFL derivation and PDA traces in a pure browser-safe module; independent tests validate grammar behavior without requiring a rendered lesson.
- Hide the complexity-specific tutor and navigation on the separate language lesson; this avoids presenting unrelated topic prompts.
