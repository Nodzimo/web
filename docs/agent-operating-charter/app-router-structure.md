# App Router Structure

## Route Ownership

- Keep route-specific code colocated with the route segment.
- Use private route folders such as `_components` and `_lib` under `src/app/[locale]`.
- Use `src/components` only for genuinely shared UI primitives that are not owned by a route.
- Use relative imports for nearby route-local modules and `@/` for imports across application areas. Follow the
  [direct import convention](exports.md) in both cases.

## Hub Project Navigation

The hub home page leads to the project showcase at `/projects`. Showcase entries use `/projects/<slug>` for their
presentation and details. A detail page can link to the project's external destination or to a standalone project
site. Give a project its own host and route tree when it needs an independent interface, navigation, or theme.

## Site And Host Routing

One Next.js application serves the hub and its project sites. The [site registry](../../src/sites/registry.ts)
owns each site's ID, canonical public hostname, local hostname, and sitemap paths. The hub serves `nodzimo.com`
and `localhost` through the `(site)` route group. Other registered sites own separate route trees under
`src/app/[locale]/sites/<id>`. See [Site Root Layouts](layouts-and-shell.md#site-root-layouts) and
[Site Token Overrides](styling.md#site-token-overrides).

Proxy selects the site from the request host and lets next-intl resolve the locale. Locale redirects pass through.
For a project site, Proxy rewrites `/<locale>/<path>` to `/<locale>/sites/<id>/<path>` internally and preserves the
locale response headers. Next.js resolves the whole path and handles missing routes inside the selected site. Proxy blocks
direct access to the internal `sites` page routes. Unknown hosts fall back to the hub at the application layer, so
configure the ingress to forward only the public hosts intended for this application.
[next-intl rewrite composition](https://next-intl.dev/docs/routing/middleware#example-additional-rewrites)

### Add A Site Or Page

1. For a new site, register its ID, canonical hostname, local hostname, and public `sitemapPaths` in the site registry.
   Create `src/app/[locale]/sites/<id>` with a [root layout](layouts-and-shell.md#site-root-layouts), home page, and
   [localized 404 files](next-intl-and-static-rendering.md#not-found-boundaries). Expose the public hostname after
   the registry entry and route tree are deployed. The ingress preserves the host, terminates TLS, and redirects HTTP,
   `www`, and configured aliases permanently to the canonical HTTPS URL.
2. Put each new page in the route tree that owns it. Add its public route pattern to
   [next-intl routing](../../src/i18n/routing.ts) when it needs a new typed pathname. Use public paths in links,
   metadata, and the registry. Next.js routes the page without a corresponding entry in Proxy.
3. For an indexable page, obtain its locale with `getLocale()` and return
   `alternates: getSiteAlternates(site, href, locale)` from `generateMetadata` alongside its title or description.
   Add its public path once to that site's `sitemapPaths`. Update the same entry when a page moves or is removed.
   The helper and sitemap expand each path across all supported locales, so list paths published in all of them.
   For a future content-driven collection, derive published paths and available translations from its content source.

### Search Metadata

The [URL helpers](../../src/sites/urls.ts) build absolute HTTPS URLs from the registered public hostname even during
local development. Each indexable page emits a self-referencing `canonical` and reciprocal `hreflang` links in its
initial HTML. Canonical URLs include the locale prefix even for the default language. `x-default` points to the same
public path without a prefix, where next-intl selects the language.
Page metadata can prerender with the page. Next-intl's automatic `Link` header is disabled because the initial HTML
already carries the language links. Google accepts HTML, HTTP headers, and sitemap annotations with equivalent effect.
Yandex recommends HTML and no longer uses sitemap annotations for language versions.
[Google localized versions](https://developers.google.com/search/docs/specialty/international/localized-versions) ·
[Yandex localized versions](https://yandex.com/support/webmaster/en/yandex-indexing/locale-pages)

The root [robots](../../src/app/robots.ts) and [sitemap](../../src/app/sitemap.ts) handlers select the site from the request
host. Robots advertises that site's sitemap. Each sitemap entry contains one `loc` for a canonical page URL on that host.
These two handlers need the request host at runtime. Localized page HTML remains eligible for SSG.
[Sitemap protocol](https://www.sitemaps.org/protocol.html) ·
[Next.js request headers](https://nextjs.org/docs/app/api-reference/functions/headers)

- Omit `priority` and `changefreq`. Google ignores both. Yandex accepts both as optional and documents `priority` as
  an input to crawl order. The current maps gain little from maintaining per-page estimates.
  [Google sitemap fields](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap#additional-notes-about-xml-sitemaps) ·
  [Yandex sitemap fields](https://yandex.com/support/webmaster/en/controlling-robot/sitemap)
- Emit `lastmod` only when the page has a reliable date for a significant content change. A build or container restart
  can happen with identical page content. Google can stop relying on modification dates that repeatedly disagree
  with what it observes. Omit the field until a page-level source is available.
  [Google on last modification dates](https://developers.google.com/search/blog/2023/06/sitemaps-lastmod-ping#the-lastmod-element)

### Verify A Site Change

Use `bun run start:preview` and the registered local hostnames to check affected sites at port 3300. Repeat the relevant
HTTP checks on the public hosts after deployment. See [App Runtime Scripts](scripts.md#app-runtime-scripts).

- Open a localized URL on the changed host and an existing host. Verify the expected shell, theme, and locale switch.
  Check HTTP 404, `noindex`, and the return link on a localized missing route. Request an internal
  `/<locale>/sites/<id>/...` page directly and expect 404.
- Check the build route table for static localized pages and inspect the initial HTML for the page's canonical URL,
  reciprocal locale links, and `x-default`. On an unprefixed deep link, verify language detection with and without
  a locale cookie. Check that the redirect retains the host, path, and query.
- On each host, require HTTP 200 from `robots.txt` and `sitemap.xml`. Check that the robots directive points to that
  host's sitemap and that its entries resolve to successful public pages on the same HTTPS host.
- On public hosts, inspect the first response with an HTTP client that leaves redirects unfollowed. Verify that HTTP,
  `www`, and configured aliases return a permanent redirect and preserve the path and query on the way to the canonical
  HTTPS URL. Browser HTTPS upgrades can hide the server's HTTP response.
