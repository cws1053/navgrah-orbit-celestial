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

- Use TanStack file routes for each Navgrah Orbit screen and shared browser-safe UI in orbit-app; this keeps navigation deep-linkable and coherent.
- Keep prototype bookings in the root React context without external calls or persistence; requests are illustrative and must not imply real payments or confirmed appointments.
- Keep marketplace search, category and selected service in the root React context so browsing selections carry into the demo appointment flow without persistence.
- Define all app styling and semantic theme roles in src/styles.css and use the shared Button variants for controls; this preserves the visual system across screens.
- Implement decorative motion using CSS keyframes and disable animations and movement under prefers-reduced-motion; this keeps the prototype lightweight and accessible.
- Manage scroll-responsive bottom navigation in the shared Shell with a passive, cleaned-up listener and CSS transitions; this keeps every screen consistent and honors reduced motion.
- Keep detailed discovery and reading tools in the browser-safe orbit-features module, with route wrappers in orbit-app passing the shared booking selection; this avoids circular imports and preserves booking handoffs.
- Keep photo previews local and revoke object URLs; Kundli charts are explicitly fixed educational samples, not calculated readings, so the prototype never implies analysis it does not perform.
- Derive daily home content from the India calendar date after hydration and refresh it while open; label rotating horoscope copy as editorial samples rather than live astronomical forecasts.
- Keep free tools and the pandit daily desk in the browser-safe orbit-free module (no imports from other orbit modules); timings are approximate weekday tables, not live calculations.
- Keep location-based sun/moon/muhurat math in the browser-safe orbit-sky module (suncalc + low-precision Moon formulas, device geolocation with a Delhi fallback); results are approximate and labelled so.
- Keep the multilingual blog (en/hi/gu) as static data in orbit-blog with per-article head() metadata; no automated web-sourced publishing without a backend.
- Keep the startup loading screen in the browser-safe orbit-loading module and mount it through OrbitGate in the root route so it ships in the first HTML; the browser's own storage answer then decides how long it stays, so no flash of hidden content or hydration mismatch.
