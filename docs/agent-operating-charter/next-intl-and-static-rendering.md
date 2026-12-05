# next-intl And Static Rendering

## Central Locale Resolution

`src/i18n/request.ts` owns locale resolution and validation. It reads the explicit `getRequestConfig` locale override
first, otherwise awaits `rootParams.locale()`, validates with `hasLocale`, and loads that locale's messages. The
namespace import follows the [next-intl routing setup](https://next-intl.dev/docs/routing/setup#with-nextroot-params);
`localeOverride` is a local alias distinguishing an explicit translation locale from the route value.

Keep `[locale]` at or above every localized [site root layout](layouts-and-shell.md#site-root-layouts). Next.js generates
root-parameter getters from dynamic segments at or above the root layout. A pass-through `src/app/layout.tsx` would move
`[locale]` below that boundary. [Next.js root parameters](https://nextjs.org/docs/app/api-reference/functions/next-root-params)

Each site root exports `generateStaticParams` using the shared `getLocaleStaticParams` helper to prerender the supported
locales. Server pages and metadata use `useTranslations`, `getTranslations`, and `getLocale` directly. The former
`setRequestLocale` calls, static-locale
helpers, and metadata-translation wrapper belonged to the legacy setup; do not restore them alongside root parameters.
Root getters are server-only and are not available in Route Handlers or Server Actions. Outside the localized route
context, provide an explicit supported locale to next-intl APIs instead of assuming a root parameter exists.

`src/i18n/routing.ts` owns routing configuration, `src/i18n/navigation.ts` owns locale-aware navigation, and
`src/i18n/request.ts` is the next-intl request configuration. Import routing and navigation from their owning modules.
Keep Proxy on the direct `./i18n/routing` import. Importing routing through a barrel that also re-exported navigation
pulled server translation and root-parameter code into the Proxy build and broke it.

Return the named `formats` table from `getRequestConfig` and use its type in `AppConfig.Formats`. Returning the table
registers the formats at runtime. The server-rendered `NextIntlClientProvider` inherits them. See
[next-intl formats](https://next-intl.dev/docs/usage/configuration#formats).

## Metadata And Client Messages

- Route metadata returns an explicit `Metadata` object using the central locale and translations. Do not export both
  `metadata` and `generateMetadata` from one route segment.
- Resolve interactive labels in Server Component wrappers and pass serializable data to narrow Client Components.
  Do not send a leaf namespace through the route provider when its labels can be prepared on the server.
- Client error boundaries receive the `ErrorPage` namespace through `NextIntlClientProvider`. The
  [error-boundary contract](next-rendering-model.md#error-boundaries) explains that scope.
- Follow [Search Metadata](app-router-structure.md#search-metadata) for canonical URLs, language links, and sitemaps.

## Not-Found Boundaries

- Each site root has a `not-found.tsx` that default-exports the shared
  [SiteNotFound](../../src/app/%5Blocale%5D/_components/site-not-found.tsx) component. It renders in the selected shell,
  and its locale-aware `/` link returns to the current host's localized home.
- Each localized route tree has a static `[...rest]/page.ts` that calls `notFound()` for unknown localized paths.
  In a project site tree, `[...rest]/loading.ts` supplies the segment's Suspense boundary with a `null` fallback.
  This keeps the catch-all from displaying a loading indicator before the localized 404.
- `src/app/global-not-found.tsx` handles unmatched routes outside the site shells. Keep `experimental.globalNotFound: true`:
  this is the documented opt-in for a global fallback with a dynamic root layout. A bundler accepting the file without
  the flag does not establish a supported configuration. See [Next not-found files](https://nextjs.org/docs/app/api-reference/file-conventions/not-found).
- The global fallback runs outside the site roots. It uses a fixed neutral-language document and a plain link to
  `/`, where normal locale detection resumes. Do not read headers or cookies merely to localize it; this would add
  request-time behavior to a standalone fallback. Reuse the existing presentation without merging it into the localized
  error UI. Its CSS, fonts, and document ownership are defined in [Layouts And Shell](layouts-and-shell.md).
- `global-not-found.tsx` supports a `metadata` export. Ordinary `not-found.tsx` does not provide the same metadata API.
- `loading.tsx` and `not-found.tsx` do not receive route props. Keep loading UI locale-neutral unless a known locale can
  be supplied through an appropriate Suspense or client boundary.
- Check initial HTML as well as the HTTP status and hydrated page. An outstanding framework issue for some unmatched
  paths is tracked in [the 404 HTML backlog](../../backlog/restore-unmatched-route-404-html.md).

## Locale Switcher Boundary

- Treat `src/app/[locale]/_components/locale-switcher.tsx` and `locale-switcher-select.tsx` as the shared reference
  server/client split for localized interactive controls. The Server Component owns translations and prepared product
  data. The Client Component owns transitions, the Select, and locale replacement of the current public route on the
  same host.
- Import RSC-safe flag icons from `@nodzimo/ui` in the Server Component, instantiate them there, and store each prepared
  icon as `ReactElement` beside its translated label and `Locale` value. Passing these ready elements through grouped
  props is supported RSC composition and avoids duplicating a locale-to-icon mapping in the client.
- Extend `SelectOption<Locale>` locally as `LocaleSwitcherOption` for rich option metadata. Keep that option type
  internal to the client module; export `LocaleSwitcherGroup` because the Server Component uses it to validate the
  prepared group contract.
- Keep the naming distinction deliberate: an option is a data object, `items` is the collection/lookup vocabulary used
  by the Select API, and `SelectItem` is the rendered compound component.
- Keep the ordered `groups` array as the single product-data source. The client's `flatMap` is a derived flat view used
  by the Select `items` lookup and custom selected-value rendering; it is not a second option model. Render popup groups
  from the original nested data.
- When mapping groups, use a keyed `Fragment` to return the separator and group without introducing an extra DOM wrapper
  into the compound Select content. Render `SelectSeparator` before every group except the first so separators appear
  only between groups.
- The locale selector is controlled by a valid `Locale` and has no placeholder option, so narrow the `SelectValue`
  render value to `Locale`, not `Locale | null`. Retain the missing-result guard after `find()` because TypeScript
  correctly returns `undefined`; rendering `null` is sufficient and should not become a localized error flow.
- Keep a named `onValueChange` parameter as `Locale | null` and guard `null` because that is the external Base UI
  single-select callback contract, even though the current product UI does not expose a clearable state.
- Preserve the localized `aria-label` on the visually unlabeled trigger. For flag-bearing rows use
  `className={'*:items-center'}` on `SelectItem`; let the custom selected-value wrapper own its
  `flex items-center gap-2` composition.
