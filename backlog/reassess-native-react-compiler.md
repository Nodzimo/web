---
status: waiting
review_after: 2027-01-04
---

# Reassess native React Compiler after option parity

## Context

The supported Babel path is retained because the experimental Rust transform omitted development memo-cache resets.
Measurements and the rejected tradeoff belong to [Toolchain Decisions](../docs/agent-operating-charter/toolchain-decisions.md#react-compiler).

## Outcome

A candidate preserves Fast Refresh cache resets, relevant compiler options/suppressions, production behavior, and SSG,
with a measured benefit on representative application code. Do not remove the supported path merely for a faster build.

## Resume when

A released Next version includes the parity fix from [issue #100085](https://github.com/vercel/next.js/issues/100085)
and [PR #100725](https://github.com/vercel/next.js/pull/100725), including any follow-up fixes.

## Next step

Check the latest discussion and released source first. Then compare generated development code, edit recovery, and
cold/warm full builds in isolation before proposing adoption.
