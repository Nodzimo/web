# Layouts And Shell

- `src/app/[locale]/layout.tsx` is the root layout and owns `<html>`, `<body>`, document language/direction, and the
  localized shell. There is no pass-through `src/app/layout.tsx`; see the [root-parameter contract](next-intl-and-static-rendering.md#central-locale-resolution).
- Keep providers, header/footer/main shell components, and font setup small and route-owned.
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
