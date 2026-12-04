# Styling

- Use `class`, `className`, `classNames`, `classes`, and `*_CLASSES` naming for values that contain Tailwind class
  strings, including string constants, arrays, and object tables. Reserve `style` and `styles` naming for inline style
  objects, `CSSProperties`, or other non-Tailwind style declarations.
- Keep WebStorm Tailwind autocomplete for non-JSX class tables scoped through the project Tailwind language-server
  `experimental.classRegex` setting. The regex should target variable declarations whose names contain class/className/
  classNames/classes/CLASSES, and should not include `styles`; JSX `className` attributes are already covered by the
  standard Tailwind class-attribute support. The project regex convention is adapted from the practical examples in
  <https://github.com/codewithhridoy/tailwind-autosuggestion-for-custom-classes>.
- WebStorm stores Tailwind language-server settings as escaped JSON inside `.idea/tailwindcss.xml`, which is not
  readable enough to reconstruct the regex later. Keep this human-readable minimal JSON block as the source reference
  for the shared class regex convention:

```json
{
	"experimental": {
		"classRegex": [
			[
				"(?:export\\s+)?(?:const|let|var)\\s+[\\w$]*(?:[Cc]lass(?:Name)?s?|[Cc]lasses|CLASSES|CLASS_NAME|CLASS_NAMES|CLASSNAME)[\\w$]*\\s*(?::[^=]+)?=\\s*([\\s\\S]*?)(?=\\n\\s*(?:export\\s+)?(?:const|let|var|function|type|interface|enum)\\b|$)",
				"(?:^|[:,\\[?]\\s*)'([^']*)'(?!\\s*:)"
			],
			[
				"(?:export\\s+)?(?:const|let|var)\\s+[\\w$]*(?:[Cc]lass(?:Name)?s?|[Cc]lasses|CLASSES|CLASS_NAME|CLASS_NAMES|CLASSNAME)[\\w$]*\\s*(?::[^=]+)?=\\s*([\\s\\S]*?)(?=\\n\\s*(?:export\\s+)?(?:const|let|var|function|type|interface|enum)\\b|$)",
				"(?:^|[:,\\[?]\\s*)\"([^\"]*)\"(?!\\s*:)"
			],
			[
				"(?:export\\s+)?(?:const|let|var)\\s+[\\w$]*(?:[Cc]lass(?:Name)?s?|[Cc]lasses|CLASSES|CLASS_NAME|CLASS_NAMES|CLASSNAME)[\\w$]*\\s*(?::[^=]+)?=\\s*([\\s\\S]*?)(?=\\n\\s*(?:export\\s+)?(?:const|let|var|function|type|interface|enum)\\b|$)",
				"(?:^|[:,\\[?]\\s*)`([^`]*)`(?!\\s*:)"
			]
		]
	}
}
```

## Tailwind And Global CSS

- `src/app/globals.css` is the shared Tailwind input. Import `tailwindcss` first, then `@nodzimo/ui/tailwind.css`,
  followed by app-owned `@theme` and layer rules. `@tailwindcss/postcss` compiles the input for Next/Turbopack.
- Web owns Preflight. The package input supplies NUI theme mappings, runtime tokens, foundation styles, and source
  registration for its built components. Use this single input so Tailwind orders app and library utilities together.
  Loading ready-built `@nodzimo/ui/styles.css` alongside it can let a duplicate base utility override a responsive
  rule. The package input already includes the mappings from `@nodzimo/ui/theme.css`.
- Put global element defaults, such as `body` styles, inside `@layer base` so Tailwind utility classes can override them
  without `!important`.
- Keep the localized `<html>` element as the opt-in NUI foundation scope with `nui-surface`, `nui-boundaries`,
  `nui-interactive`, and `nui-links`. The link foundation intentionally styles descendant hyperlinks with the shared
  NUI recipe; use `nui-link` for an isolated hyperlink outside that scope and local utilities for intentional
  overrides. Do not duplicate the recipe in an unscoped global `a` rule or a consumer-owned React wrapper.

## Site Token Overrides

Keep the Tailwind input shared. Import site-specific CSS from the owning [root layout](layouts-and-shell.md#site-root-layouts)
after `globals.css`. Lega's `theme.css` overrides `--nui-primary` and `--nui-primary-foreground` on `:root` and
`:root.dark`. Existing semantic utilities and components consume those values, including overlays portaled under
`body`. A wrapper scope below `body` would only cover its DOM descendants. Keep the palette out of the shared stylesheet
and use the existing [theme class](theme-management.md#decision) for dark values.
