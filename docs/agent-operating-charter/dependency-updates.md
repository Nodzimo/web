# Dependency Updates

- This repository uses Bun, Next.js App Router, React, TypeScript strict mode, Tailwind CSS, Biome, Dependency Cruiser,
  and next-intl. Interpret dependency changes against those project surfaces, not as isolated package version bumps.
- Use `bun run deps:outdated` or `bun outdated` for available updates.
- Use `bun run deps:audit` for dependency security audit visibility.
- Use `bun update --interactive` when the user explicitly asks to update packages interactively.
- For post-update review, inspect `package.json`, `bun.lock`, and any touched config or generated files.
- Treat audit warnings as triage input, not an automatic mandate to rewrite the dependency tree. First check whether
  direct dependencies are already up to date; if they are, classify findings by severity, runtime exposure, and whether
  they affect production code or only development tooling.
- Do not add transitive packages to `dependencies` merely to silence audit warnings.
- Consider `overrides` heavy artillery for transitive vulnerabilities. Use them only after explicit review and
  agreement, especially for critical/high findings or confirmed runtime exposure that cannot wait for upstream fixes.
- For framework/tooling updates, check app code and project tooling even when the package has few direct imports:
  `src`, `scripts`, config files, `messages`, `.codex`, and `.idea` only when relevant.
- For `@nodzimo/ui`, review the package exports Web uses, including its Tailwind compiler input. See
  [UI Kit Consumption](ui-kit-consumption.md).
- Check official upgrade commands and codemods before planning manual framework migrations. Review their output;
  a successful package installation alone does not establish migration completeness. If an official runner fails,
  diagnose the runner separately rather than changing package managers or assuming the application migration is invalid.
- For Next.js updates, read the installed docs under `node_modules/next/dist/docs/` before changing rendering, routing,
  metadata, Turbopack, or App Router behavior.
- For TypeScript major updates, treat framework integration as part of the update surface, not just `tsc --noEmit`.
  Route type generation, `next.config.ts` loading, production build type checking, IDE language services, and
  integration with `@nodzimo/ui` must all be compatible before updating the application.
- For Biome updates, treat `biome.json` as part of the dependency update surface, even for patch updates. Check the
  schema/migration surface and prefer the local `bun run biome:migrate` script when migration is needed.
- Do not recommend `bunx` for Biome migration when `@biomejs/biome` is already installed locally.
- Prefer the smallest relevant checks from [Verification](verification.md). Use `bun run project:verify` only when
  production readiness or broad framework behavior is in scope.
- Do not remove translations, generated declarations, lockfile entries, IDE settings, or dependency graph artifacts
  during dependency review unless the user explicitly asks for that cleanup.

## Next.js Upgrades With Bun

Keep dependency updates in Bun. Review the target release and its upgrade guide. Install the selected Next.js version
with `bun add --exact next@<version>` and run individual codemods only when the release requires them for APIs used here.
Inspect the manifest and lockfile after installation and run the [site verification checks](app-router-structure.md#verify-a-site-change).
The [upgrade CLI compatibility record](../../backlog/verify-next-upgrade-with-bun.md) covers the package-manager
selection issue.

## Toolchain Choices

Retained compiler and CSS integrations, comparative measurements, and conditions for reconsidering alternatives live
in [Toolchain Decisions](toolchain-decisions.md). Read that decision before proposing TypeScript 7, native React
Compiler, or the Tailwind Turbopack loader again.
