---
status: ready
---

# Evaluate Cache Components before the next major Next.js upgrade

## Context

Next.js documents that Cache Components and Partial Prefetching will become defaults in the next major release.
Evaluating the mode on the current release separates rendering changes from the major upgrade. Public localized pages
already prerender. The [Sidebar preference](../docs/agent-operating-charter/layouts-and-shell.md#sidebar) is restored in
the browser, and changing rendering mode alone cannot personalize the complete static first frame.

## Outcome

- Establish whether Web can adopt the mode before the major upgrade and record the reason for the decision.
- Preserve complete initial HTML for public localized pages. Verify metadata, locale navigation and prefetching, and
  standalone error routes under the production server.
- If a route uses request-time data, verify that its static content is still prerendered and that the request-time
  subtree streams within its own boundary. Compare production output and navigation against the current baseline.

## Next step

In an isolated branch, enable `cacheComponents` and `partialPrefetching` as directed by the installed Next.js version.
Run the production build and compare the route classifications and initial HTML. Check locale navigation with
`next start` before adopting the mode.

## References

- [Cache Components configuration and default transition](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents)
- [Next.js migration guide](https://nextjs.org/docs/app/guides/migrating-to-cache-components)
- [Request-time cookies and Suspense](https://nextjs.org/docs/app/api-reference/functions/cookies#good-to-know)
- [Next.js #100431](https://github.com/vercel/next.js/issues/100431) covers prefetch loops around redirects and includes
  a next-intl report. Applicability to Web is unverified.
- [Next.js #100670](https://github.com/vercel/next.js/issues/100670) tracks and links the fix for disk-cache reuse on
  self-hosted servers.
- [Next.js #99884](https://github.com/vercel/next.js/issues/99884) tracks and links the fix for stale cache entries during
  background revalidation.
