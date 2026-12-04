# Layouts And Shell

## Site Root Layouts

- `src/app/[locale]/(site)/layout.tsx` is Nodzimo's root layout and owns its metadata, header, sidebar, and footer.
  The `(site)` route group stays out of URLs. `src/app/[locale]/project-sites/lega/layout.tsx` is Lega's root layout
  and owns its metadata and shell. Keep `src/app` and `src/app/[locale]` free of a shared layout so each site owns its
  document and provider composition. A cross-site transition loads a new document.
  [Next.js root layouts](https://nextjs.org/docs/app/api-reference/file-conventions/layout#root-layout)
- Compose both roots with `SiteDocument` from `src/app/[locale]/_components`. It renders `<html>` and `<body>` and
  supplies the shared `Providers`. Reuse the locale and theme controls from that same directory. Keep site navigation
  and site-only providers in the owning layout. Shared provider code runs separately in each document.
- Keep `next/font` variables in `src/app/_lib/fonts.ts` for `SiteDocument` and the standalone fallbacks.
- `SiteDocument` resolves direction with `Intl.Locale#getTextInfo()` and passes the same value to `<html dir>` and the
  UI kit's `DirectionProvider` through `Providers`. Use the document attribute for native direction and the provider
  for interactive Base UI components. Keep the client translation scope limited to
  [error messages](next-intl-and-static-rendering.md#metadata-and-client-messages).

## Standalone Fallbacks

- `global-not-found.tsx` bypasses layouts and `global-error.tsx` replaces a failed root layout. Each owns a complete
  document and imports the shared [Tailwind input](styling.md#tailwind-and-global-css) directly. See
  [Error Boundaries](next-rendering-model.md#error-boundaries) for the recovery contract.

## Sidebar

In Nodzimo, `AppSidebarProvider` shares sidebar state with the trigger in the sticky header. The sidebar and the
header/main/footer column are siblings. The layout passes server-rendered children through the client provider,
so page content can remain server-owned.

The UI kit writes `sidebar_state` when the desktop sidebar changes. Web restores it in the browser through
`useSyncExternalStore`. The static HTML and hydration start with the sidebar expanded. The browser snapshot applies a
saved collapsed state after hydration, so the column can move on reload. The cookie seeds the initial state without a
live subscription. After a toggle, React state takes precedence. Reading the cookie in the shared server layout would
make Nodzimo's localized routes render on request under the current [rendering model](next-rendering-model.md).

The mobile Sheet starts closed and closes on sidebar link navigation. Its visibility is independent of the desktop
preference. `AppSidebar` maps the resolved text direction to the physical panel edge and passes `dir` to Sidebar so its
portaled mobile Sheet receives the same direction.

The Projects entry stays visually active on project detail pages. Reserve `aria-current="page"` for the exact route.
The header uses UI-kit breadcrumbs for the project hierarchy and the header label on other pages.
