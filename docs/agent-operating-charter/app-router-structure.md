# App Router Structure

- Keep route-specific code colocated with the route segment.
- Use private route folders such as `_components` and `_lib` under `src/app/[locale]`.
- Use `src/components` only for genuinely shared UI primitives that are not owned by a route.
- Use relative imports for nearby route-local modules and `@/` for imports across application areas. Follow the
  [direct import convention](exports.md) in both cases.
