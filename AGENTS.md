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
- Keep the concept as a frontend-only homepage with anchored sections and reusable disclosure controls; live rates, CMS publishing and transactions require separately connected production services.
- Store claim settings and visibility gates in a shared configuration module and test those gates so unpublished evidence cannot render.
- Keep the target range, comparison axis and current sample rate in shared claim configuration; disclosures and live sample metrics derive from it to prevent inconsistent figures.
- Use the shared Radix-based disclosure and accordion controls for keyboard focus, Escape handling and collision-aware overlays; keep motion browser-only and respect reduced-motion preferences.
- Reference uploaded page imagery through CDN asset pointers and keep card image geometry separate from text, so assets remain lightweight and copy stays readable independent of image brightness.
- Keep hero imagery after stats and disclosures in content order; group text/actions in a dedicated desktop grid column beside the image above full-width disclosures, and render the image last in smaller-screen flow so image sizing cannot separate desktop copy or overlap disclosures.
