# Layouts And Shell

- `src/app/[locale]/layout.tsx` is the root layout and owns `<html>`, `<body>`, document language/direction, and the
  localized shell. There is no pass-through `src/app/layout.tsx`; see the [root-parameter contract](next-intl-and-static-rendering.md#central-locale-resolution).
- Keep providers, header/footer/main shell components, and font setup small and route-owned.
- Keep shared `next/font` setup in `src/app/_lib/fonts.ts`. Export font variables/classes only, without unrelated
  document classes. Both the localized layout and standalone fallbacks reuse it.
- `global-not-found.tsx` bypasses layouts and owns a complete document. It imports `src/app/globals.css` directly,
  as does the localized root layout. Both use the same [Tailwind input](styling.md#tailwind-and-global-css).
- `global-error.tsx` also owns a complete document because it replaces a failed root layout. It must not depend on the
  locale shell or its providers; see [Error Boundaries](next-rendering-model.md#error-boundaries).
- Keep `Providers` thin. Pass only messages needed by client-owned translations, currently `ErrorPage`, to
  `NextIntlClientProvider`; keep ordinary translated UI server-owned.
