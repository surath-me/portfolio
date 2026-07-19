# Agent instructions

This file is guidance for AI agents (Cursor, Claude Code, etc.) working in this repo. For project overview, stack, and setup, see `README.md` — this file is the shorter, imperative companion to it. Read `README.md`'s "Design conventions" and "Known quirks / gotchas" sections too; they're not duplicated here in full.

## Before making changes

- Read the relevant section of `README.md` first — this is a mature codebase with established conventions (spacing scale, gradients, container widths), not a blank slate. Reuse an existing constant from `@/lib/layout` or `@/lib/gradients` before adding a new one-off value.
- Case-study pages (`src/app/projects/*/page.tsx`) are long, single-file pages translated section-by-section from Figma. Don't refactor their structure into shared layout components unless asked — the flat, hand-editable-per-section structure is intentional. Do still reuse the shared constants they already import from `@/lib/layout` and `@/lib/gradients`.

## Responsive work

- This site uses **three** spacing tiers, not two: mobile (base), tablet (`sm:`, 640px), desktop (`lg:`, 1024px). When asked to fix or add responsive behavior, give tablet its own value — don't let it inherit either the mobile or the desktop value by default.
- After any layout/spacing change, verify there's no horizontal overflow at narrow widths. The cheapest check: `document.documentElement.scrollWidth` should equal `clientWidth` at every width from ~200px to 1920px. Common causes if it doesn't, in order of likelihood: a heading missing `break-words`, a `FadeIn`/heading wrapper inside `flex flex-col items-center` missing `w-full`, or a fixed-px value applied without a breakpoint gate.
- `useIsDesktop()` (`@/lib/useIsDesktop`) is the canonical way for *JavaScript* logic (not just CSS) to branch on the `lg:` cutoff. Use it instead of a new `window.matchMedia` call so the cutoff can't drift out of sync with the CSS breakpoint.

## Images

- Source of truth for new/updated images is Figma, via the Figma Dev Mode MCP tools (`get_screenshot`, `get_design_context`) — not hand-coded from a CSS export.
- **Never convert PNG → JPG (or vice versa) unless explicitly asked.** The user has corrected this before; PNG is the default expectation for this project.
- **Never delete a source file the user just supplied** until its replacement is confirmed working — `rm` doesn't go through Trash.
- Export/resize at native or 2x (retina) resolution, matching how the rest of the site's images were exported. Use `sips` for local resizing (no ImageMagick/ffmpeg available); avoid `sips -Z` on narrow/portrait images since it resizes by the larger dimension and can crush the other axis.

## Verifying changes

- Run `npx tsc --noEmit` after any non-trivial change — it's fast and catches most mistakes before a full build.
- Run `npm run build` before considering a task done, with `.next` cleared (`rm -rf .next`) and no dev server running concurrently against the same `.next` directory (they fight over build output and produce a spurious `MODULE_NOT_FOUND`).
- Don't add a testing/QA dependency (Playwright, etc.) to `package.json`/`package-lock.json` — if you need one for a one-off verification (e.g. a headless-browser overflow check), install it with `--no-save` and remove it again afterward.
- If you touch shared constants in `@/lib/layout` or `@/lib/gradients`, grep for other files still using an old duplicated literal instead of importing the constant — this codebase has had real bugs from that kind of drift (see the gradient-heading note in `README.md`).

## Git / shell

- Don't run broad, unscoped filesystem searches (e.g. `find /` or grepping outside the project directory) — stay scoped to the workspace.
- Follow the standard git safety rules: never amend, force-push, or skip hooks unless explicitly asked; never commit unless explicitly asked.
