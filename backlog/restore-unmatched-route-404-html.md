---
status: waiting
review_after: 2027-01-04
---

# Restore complete initial HTML for unmatched-route 404 responses

## Context

On Next.js 16.5.0 in production mode, `/missing.file`, `/xx/missing.file`, and `/api/missing` returned HTTP 404 with
an empty `<html id="__next_error__">` shell and zero stylesheet links on both hosts. A localized missing page
(`/ar/no-such-page`) returned HTTP 404 with the Arabic RTL shell and styles. Hydration or the status code alone can hide
the missing initial HTML.

The empty shell was also reproduced with Next.js 16.4.6 before and after the root-parameter migration. Keep the localized
catch-all, whose removal sends ordinary localized misses to the global fallback. The fix for
[navigation away from the global 404](https://github.com/vercel/next.js/pull/100592) addresses a different symptom.

## Outcome

Unmatched paths return complete, styled initial 404 HTML while localized 404s retain their locale shell and messages.
Do not trade this for a 200 response, dynamic rendering, or removal of the localized boundary.

## Resume when

A released Next version addresses [issue #99287](https://github.com/vercel/next.js/issues/99287), or its discussion
provides a supported workaround compatible with both local and global fallbacks.

## Next step

Check the latest issue discussion. Compare initial production HTML and status for the affected paths and localized
controls; inspect response content before hydration rather than accepting an empty shell with the correct status.
