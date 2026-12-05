---
status: ready
---

# Add analytics per public site

## Context

The hub and standalone project sites share one deployment. Google Analytics and Yandex Metrica need separate
measurement per site. The [site root layouts](../docs/agent-operating-charter/layouts-and-shell.md#site-root-layouts)
own their respective documents and site-specific integrations.

## Outcome

Each enabled site reports to its own measurement configuration. Verify page views on initial load and client-side
navigation, including locale changes, without duplicate events or events reaching another site's configuration.
Preserve static rendering for public localized pages.

## Next step

Choose the first site to instrument, identify its measurement properties and tracker IDs, and define the page-view
behavior before adding the integration.
