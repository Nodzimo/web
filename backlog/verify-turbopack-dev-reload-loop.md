---
status: waiting
review_after: 2027-01-04
---

# Verify the fix for the Turbopack dev reload loop

## Context

On Next.js 16.4.6, the Nodzimo projects page entered a full-document reload loop in `next dev`. A live Edge capture
confirmed that each HMR connection received a Turbopack `restart` for the same client chunk, followed by
`location.reload()`. The loop continued after React Developer Tools was disabled.

The live HMR sequence matches the upstream reports. The initial trigger in this workspace remains unknown. On Next.js
16.5.0, five to six restarts with a warm dev cache, both hosts open in Edge Split Screen, and navigation, locale, and
theme changes did not reproduce the loop. The test in the upstream references is absent from the 16.5.0 tag, and this
local result does not establish a fixing release.

## Outcome

With the candidate Next.js release, both hosts remain usable after repeated warm-cache dev-server restarts. HMR applies
an ordinary source edit, and no document enters a repeated reload cycle.

## Current workaround

Use the existing `bun run dev:webpack` script on port `3150` to continue local development if the Turbopack loop recurs.

## Resume when

A stable Next.js release includes an upstream fix or the upstream warm-cache regression coverage.

## Next step

Retest on the candidate release with both hosts open and a populated Turbopack dev cache. Repeat server restarts while
keeping the tabs open. On each restart, record HMR `restart` messages and document requests, then verify an ordinary
source edit still applies through Fast Refresh. Use the upstream regression test as the reproduction reference.

## References

- [Next.js issue #100251](https://github.com/vercel/next.js/issues/100251)
- [Next.js issue #100267](https://github.com/vercel/next.js/issues/100267)
- [Upstream warm-cache regression test](https://github.com/vercel/next.js/commit/da13d4d5f10f82fbc18316d2f71fec9f3a85363a)
