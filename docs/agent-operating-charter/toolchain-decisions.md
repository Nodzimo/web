# Toolchain Decisions

Keep the supported Babel React Compiler integration, TypeScript 6, and Tailwind PostCSS integration. These choices
follow source/behavior comparisons, not a blanket rejection of native tooling. The isolated measurements below used
the small two-page localized application on Windows; they measure development/build work, not browser runtime speed,
and must not be extrapolated linearly to a larger route count.

## React Compiler

`reactCompiler: true` enables the supported React Compiler integration in Next.js. Do not add the experimental
`turbopackRustReactCompiler` flag yet. In the comparison, native compilation reduced median cold full-build time from
17.6 s to 14.6 s, while warm builds were 9.9 s versus 9.4 s. Both variants still performed route generation and type
checking, so faster compilation alone did not determine the decision.

The decisive difference was development output: the native transform omitted the source-hash memo-cache reset emitted
by the Babel path in `ThrowErrorButton`. This risks retaining values across Fast Refresh edits. Upstream also reports
other option/suppression parity gaps in [issue #100085](https://github.com/vercel/next.js/issues/100085), with a proposed
fix in [PR #100725](https://github.com/vercel/next.js/pull/100725). Build success does not establish equivalent editing
behavior. [Revisit native compilation](../../backlog/reassess-native-react-compiler.md) after the parity fix ships.

## TypeScript

Retain TypeScript 6 because of tooling compatibility. Next.js already supports TypeScript 7. The
[project-local CLI integration](https://nextjs.org/docs/app/api-reference/config/typescript#using-typescript-7)
is now the default; `experimental.useTypeScriptCli: true` would repeat that default. The earlier missing-Compiler-API
setup failure no longer occurs with the current Next.js integration. Do not switch package managers or add a
compatibility shim based on that obsolete diagnosis.

If an automatic installer invokes another package manager and leaves a mixed `node_modules` installation, stop the
running processes, remove the mixed installation, and reinstall with Bun from the agreed lockfile. Restore the intended
manifest and lockfile first if the installer changed them; do not modify application code to repair an installation.

The isolated TypeScript 7.0.2 comparison passed Next.js route generation, app type checking, and production builds.
Median `type:check` time fell from 5.26 s to 1.65 s; non-incremental `tsc` fell from 4.74 s to 0.57 s. However,
Dependency Cruiser 18.9 lost all 11 type-only edges and classified nine formerly resolved alias edges as `undetermined`,
while still reporting no violations. A green exit therefore concealed a weaker architecture check. Keep the existing
compiler until [the graph-compatibility retest](../../backlog/reassess-typescript-native-tooling.md) preserves those
semantics; do not remove the graph gate to obtain the speedup.

## Tailwind Integration

Keep `@tailwindcss/postcss`. The official [`@tailwindcss/turbopack` loader](https://github.com/tailwindlabs/tailwindcss/tree/v4.3.5/packages/@tailwindcss-turbopack)
is another adapter to the same Tailwind compiler, Oxide scanner, and optimizer, not a new rendering or Rust upgrade.
The comparison used Tailwind 4.3.5 and Next.js 16.4.6. Across 30 Turbopack builds, application CSS was byte-identical and
localized prerendering stayed unchanged.

| Integration        | Median cold full build | Median warm full build |
| ------------------ | ---------------------- | ---------------------- |
| Existing PostCSS   | 16.18 s                | 9.17 s                 |
| Loader alone       | 16.01 s                | 9.32 s                 |
| Loader and PostCSS | 15.56 s                | 8.61 s                 |

Alternating the baseline with loader-plus-PostCSS reversed the apparent advantage between runs; this did not establish
a repeatable speed benefit. HTTP checks saw updated utilities in every variant, but did not measure browser HMR or
rendering latency. CSS Modules worked with the corrected upstream rule; do not reintroduce the removed `as: '*.css'`
example option.

Loader-only testing also left `@variant` unprocessed in a stylesheet using no other Tailwind feature. The
[upstream fix](https://github.com/tailwindlabs/tailwindcss/pull/20746) is merged but is absent from the evaluated loader.
Retaining PostCSS handled that case, but added a dependency/rule without simplifying the pipeline. Webpack builds
without PostCSS exited successfully while omitting required utilities; that is an additional compatibility cost,
not the sole reason for retaining PostCSS.

A separate synthetic watch check found that newly imported CSS outside the source directory was not watched reliably
with either adapter. Track the [loader](https://github.com/tailwindlabs/tailwindcss/pull/20762) and
[PostCSS](https://github.com/tailwindlabs/tailwindcss/pull/20763) reports; do not misclassify this shared limitation as a
loader-only regression. Reconsider the loader when fixes ship and a representative profile establishes a worthwhile
benefit. No permanent override or second CSS pipeline is justified by its availability alone.
