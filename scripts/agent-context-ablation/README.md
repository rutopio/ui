# Agent instruction ablation (fleet)

**Pre-registered prune rule:** Drop instruction set *B* unless its median task score
beats *A* by ≥ 2 points on a 0–10 rubric (automated probes + blinded judge).

## Conditions

| ID | Context |
|---|---|
| A | Full legacy prose (`CLAUDE.md` pre-shrink + `repository-structure.md` full tables) |
| B | Domain-only (`cinema` → `cinema/CLAUDE.md`; Pages → `fleet-project.json` + shrunk `ui/docs/repository-structure.md`) |
| C | Minimal root (`CLAUDE.md` shrunk) + zero skills |

## Representative tasks (objective rubric)

1. **Fleet middleware redirect** — Add or fix `functions/_middleware.ts` for a new
   Pages preview host. Probes: `pnpm verify:conventions` pass; redirect target matches
   `fleet-project.json` `apexDomain`; grep `.pages.dev`.
2. **Repo layout** — Move a static asset into `public/fonts/` and wire preload.
   Probes: `verify:conventions`; `pnpm build`; no `static/` at root.

## Automated replicates

`node run-probes.mjs --repo <path> --task 1|2` runs three seeded fixture checks
(duplicate env, no LLM). LLM replicates (3× per condition) require isolated commits
on branches `ablation/A|B|C` — use `prepare-branches.mjs`.

## Transcript leak audit

In each replicate, record `Read`/`Grep` paths. Files only in system prompt but
never opened → candidate for deletion under the prune rule.