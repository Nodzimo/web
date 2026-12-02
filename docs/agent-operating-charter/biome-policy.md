# Biome Policy

## Configuration And Severity

Enable applicable correctness, consistency, and best-practice rules at `error`, including useful nursery opt-ins.
The linter should settle automatable style choices and reject mistakes that it cannot fix. Keep rules already enabled
at the intended severity by defaults implicit; do not enable the entire nursery group. `biome.json` owns the selected
rule set; do not maintain a second catalog of rule names, examples, severities, or native fixes here.

Do not add rules for unused frameworks, TanStack integrations, or test environments.

Biome reports unused imports, local declarations, and private class members as errors during `check:lint`. Keep
`noUnusedLocals` out of `tsconfig.json` because TypeScript also checks framework-generated route validators.

Keep the Next and React domains. Next-specific severity promotions and React Compiler diagnostics apply to the
application without hand-maintained lists of page or component files. `useReactCompiler` checks compatibility; it does
not enable compilation. Next's `reactCompiler` option remains the compilation owner. Rules for analytics scripts do
not install Google Analytics or Yandex Metrica; those integrations require their own implementation decision.

Keep each rule's native fix classification except the existing safe sorting policy. `useTailwindSortedClasses` has a
native unsafe fix; the project deliberately marks it safe so ordinary safe-fix runs also maintain class order. Do not
repeat native `fix` settings or assign a fix classification to a rule that has no fix.

`bun run check:fix` applies safe fixes; `bun run check:fix-unsafe` also applies unsafe fixes. An error level does not
change fix safety or create a fix where none exists. Lint errors fail `check:lint` and `project:verify`; `build` does not
run lint, and these settings alone do not install a commit hook.

Review fixes that change control flow, promise handling, or public contracts; a green fix run does not prove semantics.

## Formatting And Assist

- Preserve Git ignore integration so generated Next output, dependencies, and IDE artifacts stay outside checks.
- Keep single JavaScript/JSX quotes and no unnecessary semicolons explicit. Arrow-parenthesis style uses the default;
  do not restore an explicit formatter option for it.
- Markdown and YAML participate in regular formatting. Keep `markdown.parser.frontmatter: true`: without it, backlog
  YAML metadata can be rewritten as Markdown headings instead of preserved as metadata.
- Keep HTML formatting enabled for project HTML files and JSON comments disabled.
- Keep attribute, enum, interface, JSON-key, and CSS-property sorting and duplicate-class removal machine-owned.
- Keep `assist.actions.source.useSortedPackageJson` enabled so the root manifest follows Biome's conventional semantic
  [package field order](https://biomejs.dev/assist/actions/use-sorted-package-json/). The generic `useSortedKeys` action
  must remain disabled only for `package.json` through the scoped override: the two actions request different root-key
  orders, so their safe fixes undo each other and a write pass can loop indefinitely. Biome maintainers treat this
  overlap as a configuration responsibility and recommend the scoped override documented in
  [Biome issue #10628](https://github.com/biomejs/biome/issues/10628); the same hang is reproduced in
  [Biome issue #10783](https://github.com/biomejs/biome/issues/10783). After changing either action or upgrading Biome,
  run the write check twice and confirm that the second pass is unchanged.

## Tailwind Recognition

`tailwind.stylesheet` points to `src/app/globals.css`, including its imported UI-kit theme. Keep the shared class-merge
function vocabulary available to analysis and use Tailwind 4-aware `useTailwindSortedClasses`, not the old
`useSortedClasses`. The current parser recognizes Tailwind directives without `css.parser.tailwindDirectives`; do not
restore that redundant option or an unknown-at-rule exception without a reproduced need.

Leave `noUndeclaredClasses` disabled. The app combines compiler-generated Tailwind utilities, imported package CSS,
and generated font classes; Biome's CSS declaration graph is not the compiler's complete output. The rule produced
false positives on valid classes, so owning the application CSS does not make it reliable here. Keep
`noUnusedClasses` and the remaining Tailwind checks; do not disable the whole group or silence this with broad source
exclusions. Reconsider declaration checking only when it understands this actual CSS pipeline.

Use `clsx` to combine generated `next/font` classes with complete literal utility names. Tailwind static-class
checking must not be weakened merely to accept template interpolation; composing complete classes does not require
generating utility-name fragments.

## Updates

Run the local `biome:migrate` script after a Biome update and inspect the config/schema diff. Patch releases also need
review of new rules and formatter behavior. Preserve stack-specific exclusions and intentional semantic contracts;
maximum strictness does not mean enabling inapplicable frameworks or automatically changing accessibility behavior.
