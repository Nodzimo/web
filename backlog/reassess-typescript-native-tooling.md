---
status: waiting
review_after: 2027-01-04
---

# Reassess TypeScript 7 without weakening dependency checks

## Context

Next supports the native CLI, but the evaluated Dependency Cruiser integration silently lost type-only and alias
classification. The current blocker and speed comparison belong to [Toolchain Decisions](../docs/agent-operating-charter/toolchain-decisions.md#typescript).

## Outcome

Route type generation, type checking, production builds, and dependency-graph semantics remain intact with a clean
single-package-manager install. Successful exit codes alone do not establish graph compatibility.

## Resume when

TypeScript 7.1 or later supplies the required programmatic API and Dependency Cruiser supports it, or Dependency
Cruiser documents another supported integration that preserves this project's graph.

## Next step

Verify upstream support before installing. Compare module/dependency graphs with TypeScript 6: type-only edges, alias
resolution, and violations must retain their meaning. Recheck build and type-check timings only after that gate passes.
