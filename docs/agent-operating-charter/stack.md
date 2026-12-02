# Stack

- Package/runtime tooling: Bun.
- Runtime baseline: Node 26.x, Bun 1.4.x.
- Framework: Next.js 16 App Router with React 19 and TypeScript strict mode.
- Styling: Tailwind CSS v4, checked by Biome with sorted Tailwind classes.
- Internationalization: `next-intl` with locale routes under `src/app/[locale]`. Use the
  [locale-aware navigation helpers](next-intl-and-static-rendering.md#central-locale-resolution) for localized routes.
