# Layouts And Shell

- `src/app/[locale]/layout.tsx` owns `<html>`, `<body>`, document language and direction, shared providers, and static
  locale parameters. There is no pass-through `src/app/layout.tsx`. See the
  [root-parameter contract](next-intl-and-static-rendering.md#central-locale-resolution).
- `src/app/[locale]/(site)/layout.tsx` owns the Nodzimo shell and site metadata. The route group lets sibling branches
  use the same document without inheriting the site's header, sidebar, and footer. The group name is omitted from URLs.
- Keep shared `next/font` setup in `src/app/_lib/fonts.ts`. Export font variables/classes only, without unrelated
  document classes. Both the localized layout and standalone fallbacks reuse it.
- `global-not-found.tsx` bypasses layouts and `global-error.tsx` replaces a failed root layout. Each owns a complete
  document and imports the shared [Tailwind input](styling.md#tailwind-and-global-css) directly. See
  [Error Boundaries](next-rendering-model.md#error-boundaries) for the recovery contract.
- Resolve text direction in the locale layout with `Intl.Locale#getTextInfo()` and pass the same value to `<html dir>`
  and the UI kit's `DirectionProvider` in `Providers`. The HTML attribute sets document direction, while the provider
  gives interactive Base UI components the matching context.
- Keep `Providers` thin. Pass only messages needed by client-owned translations, currently `ErrorPage`, to
  `NextIntlClientProvider`; keep ordinary translated UI server-owned.

## Sidebar

`AppSidebarProvider` shares the UI kit's sidebar state with the trigger in the sticky header. The sidebar and the
header/main/footer column are siblings. The layout passes server-rendered children through the client provider,
so page content can remain server-owned.

The UI kit writes `sidebar_state` when the desktop sidebar changes. Web restores it in the browser through
`useSyncExternalStore`. The static HTML and hydration start with the sidebar expanded. The browser snapshot applies a
saved collapsed state after hydration, so the column can move on reload. The cookie seeds the initial state without a
live subscription. After a toggle, React state takes precedence. Reading the cookie in the shared server layout would
make the localized routes render on request under the current [rendering model](next-rendering-model.md).

The mobile Sheet starts closed and closes on sidebar link navigation. Its visibility is independent of the desktop
preference. `AppSidebar` maps the resolved text direction to the physical panel edge and passes `dir` to Sidebar so its
portaled mobile Sheet receives the same direction.
