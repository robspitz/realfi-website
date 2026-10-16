<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Website architecture
- Use the shared site-width container for all section content and navigation; centralised width and gutters keep section edges consistent.
- Keep homepage rates and claims as frontend concept samples; only partner enquiries use Cloud persistence, so the marketing pages do not introduce wallet connections or transactions.
- Reuse the shared site shell across public pages and keep partner logo groups in a client-safe data module; this preserves consistent navigation, footer and asset proportions.
- Partner enquiries use one client/server Zod schema and a public insert-only server function with a server-side privileged client; submissions remain inaccessible to visitors and success appears only after storage succeeds.
- Store claim settings and visibility gates in a shared configuration module and test those gates so unpublished evidence cannot render.
- Keep the target range, comparison axis and current sample rate in shared claim configuration; disclosures and live sample metrics derive from it to prevent inconsistent figures.
- Use the shared Radix-based disclosure and accordion controls for keyboard focus, Escape handling and collision-aware overlays; keep motion browser-only and respect reduced-motion preferences.
- Reference uploaded page imagery through CDN asset pointers and keep card image geometry separate from text, so assets remain lightweight and copy stays readable independent of image brightness.
- Keep hero imagery after stats and disclosures in content order; group text/actions in a dedicated desktop grid column beside the image above full-width disclosures, and render the image last in smaller-screen flow so image sizing cannot separate desktop copy or overlap disclosures.
- Keep the seniority statement as a full-width card strip directly under the return-source cards with its icon at the left, and the variable-return risk statement as plain muted text directly below that strip; place each disclosure icon inline just after its own text rather than in a shared column, so the strip reads as content and the legal line stays subordinate to it.
