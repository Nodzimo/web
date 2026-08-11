---
status: ready
---

# Normalize TypeScript check scripts

## Context

`tsconfig.json` already declares `noEmit: true`, so an additional `--noEmit` flag in a TypeScript check command is
redundant. The current Next application script runs `next typegen && tsc --noEmit`; the type generation is required
because the TypeScript program includes generated Next route types, but the CLI flag should be reviewed.

The maintained TypeScript projects use different application models: the UI kits check referenced TypeScript projects
through `tsc --build`, while applications may need framework-specific generation before checking. Their commands must
share a clear contract without pretending that their prerequisites are identical.

## Outcome

- Every maintained TypeScript project exposes a consistently named type-check command.
- TypeScript emits no compiler output by configuration, not by redundant command-line flags.
- Framework-required preparatory work, including Next route type generation, remains part of the relevant check.
- Build and audit scripts invoke the appropriate type check exactly once.

## Next step

Audit each maintained project’s tsconfig files and package scripts, define the shared naming and invocation contract,
then update scripts and their focused documentation together.
