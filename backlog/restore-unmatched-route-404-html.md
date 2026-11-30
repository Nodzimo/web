---
status: waiting
review_after: 2027-01-04
---

# Restore complete initial HTML for unmatched-route 404 responses

## Context

On the evaluated Next 16.4.6, `/missing.file`, `/xx/missing.file`, and `/api/missing` returned status 404 but an empty
`<html id="__next_error__">` shell without the fallback's initial content/styles. Hydration or the status code can hide
this defect. Localized missing-page controls rendered complete HTML.

The empty-shell symptom was reproduced before and after the root-parameter migration on the same Next version; this
comparison does not establish its first affected release. Removing the localized catch-all made the global fallback
handle every miss, but discarded localized 404 behavior, so that workaround was rejected.

## Outcome

Unmatched paths return complete, styled initial 404 HTML while localized 404s retain their locale shell and messages.
Do not trade this for a 200 response, dynamic rendering, or removal of the localized boundary.

## Resume when

A released Next version addresses [issue #99287](https://github.com/vercel/next.js/issues/99287), or its discussion
provides a supported workaround compatible with both local and global fallbacks.

## Next step

Check the latest issue discussion. Compare initial production HTML and status for the affected paths and localized
controls; inspect response content before hydration rather than accepting an empty shell with the correct status.
