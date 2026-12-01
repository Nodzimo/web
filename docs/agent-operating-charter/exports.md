# Exports

- Use default exports only for framework convention files that require them, such as `page.tsx`, `layout.tsx`,
  `loading.tsx`, `not-found.tsx`, `error.tsx`, `template.tsx`, and config entry points.
- Use named exports for ordinary components, utilities, constants, and route-local helpers.
- Prefer `export function ComponentName()` for normal React components.
- Import application code directly from the module that defines it. Avoid barrel modules, including route-local
  `index.ts` files that only re-export other modules. Direct imports keep dependencies visible across Proxy, server,
  and client graphs.
- Import third-party packages through their public entrypoints.
- Detailed export style conventions live in [Code Style Conventions](code-style-conventions.md).
