---
status: waiting
review_after: 2027-01-04
---

# Verify the Next.js upgrade CLI with Bun

## Context

Next.js documents `bunx next upgrade`, but the package-manager selector shipped with 16.5.0 ignores Bun's user agent
and `bun.lock`. In this checkout, evaluating the selector with a Bun user agent selected pnpm and built a
`pnpm dlx` command for the codemod. The selector was tested independently of the upgrade.

The upstream report about the same selector was closed for an invalid reproduction link. The open Bun support
proposal covers the shared selector. Neither establishes that the upgrade CLI works with Bun.

## Outcome

The official upgrade command selects Bun in a project with `bun.lock` and completes an approved upgrade without
creating another lockfile or switching the installer.

## Current workaround

Use the [Bun upgrade procedure](../docs/agent-operating-charter/dependency-updates.md#nextjs-upgrades-with-bun).

## Resume when

A stable Next.js release advertises Bun selection in its upgrade launcher or includes a change to the shared selector
that also covers the upgrade command.

## Next step

Inspect the released launcher and rerun the selector check with Bun's user agent and lockfile. If it selects Bun,
verify a complete upgrade in a disposable Bun checkout before using it on Web.

## References

- [Official upgrade commands](https://nextjs.org/docs/app/getting-started/upgrading)
- [Bun support proposal #81762](https://github.com/vercel/next.js/pull/81762)
- [Related package-manager detection report #94220](https://github.com/vercel/next.js/issues/94220)
