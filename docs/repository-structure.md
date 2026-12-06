# Repository structure

Executable source of truth: `pnpm verify:conventions` runs
`scripts/verify-repository-conventions.mjs`, driven by `fleet-project.json`.
CI and local `check` both call it; do not duplicate folder rules in agent docs.

## Judgment (not linted)

- Create directories when they earn a purpose; never add empty template folders.
- `src/components/` may grow feature folders (`article`, `mahjong`, `create`, …).
  Keep private helpers beside their owner; extract hooks/utils only when reused.
- Brand, OG, and logo assets stay even when `grep` finds no reference.
- Before deleting `public/` files, remember dynamic paths, bracket filenames
  (`PaperMono[wght].woff2`), and implicit convention files (`favicon*`,
  `_headers`, `robots.txt`, `registry.json`, …).
- UI ships `dist/` for git-tag installs; Pages sites do not commit `dist/`.
- Moving files: `git mv`, then fix imports, asset URLs, registry exports, and
  re-run that repo’s `pnpm check` + `pnpm build`. UI moves also rebuild the
  playground and spot-check consuming sites.

For per-site exceptions (portfolio `resume/`, EmojiSalon `public/twemoji/`,
mahjong `assets/fonts/`), follow existing trees — the verifier only enforces
shared SPA/UI invariants.