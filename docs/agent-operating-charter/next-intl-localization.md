# next-intl Localization

- Treat `messages/en.json` as the default locale and primary translation source.
- Consult `messages/ru.json` for tone, jokes, cultural references, and intent.
- Generate secondary locales from English while consulting Russian when wording is ambiguous.
- Keep locale order grouped by product intent:
  - `en`: default/canonical source.
  - `ru`: Russian reference for tone and intent.
  - `be`, `uk`: nearby Slavic block.
  - `de`, `fr`, `it`, `es`: European block.
  - `ar`: Modern Standard Arabic for broad Arabic UI use.
  - `zh`: Simplified Chinese with Mainland-style UI wording.
  - `ja`: natural Japanese UI wording, concise and not overly literal.
- Preserve this base order in routing and non-grouped locale surfaces: `en`, `ru`, `be`, `uk`, `de`, `fr`, `it`, `es`,
  `ar`, `zh`, `ja`.
- The grouped locale switcher is the intentional user-visible exception. Preserve the exact UI-kit grouping, headings,
  and sequence:
  - `Western European`: `en`, `de`, `fr`, `it`, `es`.
  - `East Slavic`: `ru`, `be`, `uk`.
  - `Middle Eastern`: `ar`.
  - `East Asian`: `zh`, `ja`.
- Treat those English headings as the canonical message source and localize the headings naturally in every supported
  locale. Do not flatten or reorder the selector to match the routing list.
- Do not invent dialect-specific Arabic, Traditional Chinese, regional Japanese variants, or alternate European regional
  variants unless the user explicitly asks.
- Language detection can fall back to English for a Traditional Chinese preference when the browser supplies no other
  supported language. A direct `/zh` link and the locale switcher still select Simplified Chinese.
- Preserve ICU expressions exactly:
  - variables like `{name}`, `{count}`, `{locale}`
  - select/plural argument names
  - rich-text tags like `<link>...</link>`
- Do not translate brand names, route slugs, component names, CSS classes, env names, file paths, or technical
  identifiers.
- Use `bun .agents/skills/next-intl-localizer/scripts/check-locales.ts` for deterministic locale key and ICU placeholder
  checks.
- Use `bun run i18n:check` for the project-level next-intl validation path when dependencies are available.
