# App Router Structure

## Route Ownership

- Keep route-specific code colocated with the route segment.
- Use private route folders such as `_components` and `_lib` under `src/app/[locale]`.
- Use `src/components` only for genuinely shared UI primitives that are not owned by a route.
- Use relative imports for nearby route-local modules and `@/` for imports across application areas. Follow the
  [direct import convention](exports.md) in both cases.

## Site And Host Routing

One Next.js application serves the hub and project sites. Hub project details live under `/projects`. A project site
has its own host and keeps its internal navigation on that host. A detail page can also link to an independently hosted
resource, as the Nodzimo UI detail page does for Storybook. See [Layouts And Shell](layouts-and-shell.md#site-root-layouts)
for the document boundary.

`project-sites` is an application-owned filesystem segment. Proxy rejects direct requests to it. For public page
requests, `src/proxy.ts` runs next-intl first and passes redirects through. On `lega.localhost`, it rewrites the
resolved `/[locale]` or `/[locale]/guide` to the corresponding route under `/[locale]/project-sites/lega`, preserving
the next-intl response headers. Other page paths matched by Proxy return 404 on that host. Keep site links and the
next-intl pathname table on the public paths.
[next-intl rewrite composition](https://next-intl.dev/docs/routing/middleware#example-additional-rewrites)

The Lega host mapping is local. `bun run dev` serves both `http://localhost:3100/en` and
`http://lega.localhost:3100/en` from one process. Production exposure requires an explicit host mapping and deployment
configuration. Before exposing a production host, verify its HTTPS entry point, canonical origin and sitemap behavior,
locale switching on a deep link, and isolation from the hub routes.
