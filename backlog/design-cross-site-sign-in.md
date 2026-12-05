---
status: ready
---

# Design sign-in across the hub and project sites

## Context

The hub and its project sites use separate canonical hosts under the same registered domain. The product goal is
for users to sign in once and move across participating sites without signing in again. Account, session, and API
ownership still need a decision.

## Outcome

Define participating hosts, who owns identity and sessions, and how sign-in and sign-out work across hosts.
Keep the public localized routes eligible for prerendering.

## Next step

Identify the first user flow that needs an account and its participating hosts. Use it to compare host-scoped
sessions with a shared domain session before choosing a sign-in design.
