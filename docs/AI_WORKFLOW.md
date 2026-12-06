# AI Workflow — how AI agents must work in this repo

Last updated: 2026-11-05

This file governs any AI agent (Codex, Claude, Copilot, humans acting like agents…) working on Dexforge. It is written so a fresh agent with zero memory can operate safely.

## Required reading order (start of EVERY session)

1. `docs/HANDOFF.md` — exact state where the previous session stopped.
2. `docs/PROGRESS.md` — milestone status.
3. `docs/ROADMAP.md` — what belongs to the next version.
4. `docs/PROMPT.md` — product contract (never edit it).
5. `docs/DECISIONS.md` — don't relitigate decided things.
6. `AGENTS.md` — commands & conventions.

## Session lifecycle

1. **Plan** — pick tasks from ROADMAP/HANDOFF; small chunks; write down what "done" is.
2. **Branch** — `feat/<short-name>` (never work on `main` directly; `fix/…` for patches).
3. **Implement** — Conventional Commits, small and frequent. Squash-worthy work-in-progress is fine on the branch.
4. **Verify** — `pnpm lint && pnpm typecheck && pnpm test && pnpm build`. Fix before continuing.
5. **Docs** — update the docs you touched (PROGRESS, CHANGELOG, ARCHITECTURE/DATA_SOURCES/KNOWN_ISSUES as applicable) **in the same session**.
6. **Ship** — PR via `gh`, wait for CI, merge yourself (PATCH-level work), delete branch.
7. **End of session** — rewrite `docs/HANDOFF.md` from scratch, update PROGRESS + HANDOFF + CHANGELOG on `main`.

## Autonomy boundaries (from docs/PROMPT.md §6 — hard rules)

- PATCH and small in-milestone features: fully autonomous (branch + PR + merge).
- MINOR (`x.Y.0`) / MAJOR (`X.0.0`) release: **STOP** — prepare a review package (summary, screenshots, test results, docs, proposed changelog) and wait for explicit owner approval before tagging/publishing.
- Ask first: stack changes (new ADR required), paid services, deleting data, large architecture rewrites, anything legally uncertain.

## Hard rules

- The deployed site must never call PokeAPI (only static `/public/data` + raw.githubusercontent sprites).
- Never commit secrets, caches (`scripts/.cache`), or generated data dumps outside `/public/data`.
- No ripped 3D game models. No paid services.
- TypeScript `strict` stays on; no `any` without a written excuse; no `eslint-disable` without a comment explaining why.
- UI: Spanish default, English present; mobile-first; respect `prefers-reduced-motion`.
- **Visual direction (ADR-012 «Revista»):** strategy magazine — newsprint ground, black ink, yellow = act, cyan = good, magenta = hurts; Anton headlines + condensed Archivo labels; 2–3px black rules, hard offset shadows, halftone; official artwork as cut-outs. No glassy/soft glow aesthetics. Supersedes the ADR-008 pixel-cozy direction.
- **PR scope (ADR-009):** one PR = one cohesive change (≤ ~400 changed lines excluding generated data, or one screen/feature slice). ROADMAP tasks are pre-sized as PRs; if a task grows past the budget, split it first. GitHub issues track PR-sized units.
- Stuck 3 attempts on the same problem → document in `KNOWN_ISSUES.md`, open a GitHub issue, move on. Never loop forever.
- If the task list changes: update `ROADMAP.md` and keep GitHub issues in sync.

## Lessons learned

_(Append as they happen. Mistakes documented here are mistakes not to repeat.)_

- (2026-11-05) Don't generate docs with accidental non-English fragments; proofread generated markdown files with a multilingual-symbol grep before committing.
- (2026-11-05) Write per-file first pass to disk rather than long in-memory chains; keeping files small keeps diffs reviewable.
- (2026-11-06) **Never merge before CI is actually green.** On PR #10 the merge slipped through while checks were still running (no branch protection on this repo) and `main` went red for one commit. Rule: run `pnpm pre-commit` locally before `gh pr create`, and for `gh pr merge` use `--watch`/`gh pr checks --fail-fast` confirmation, or `gh run watch` on the post-merge `main` run afterward.
- (2026-11-06) PowerShell quoting pitfalls with the GitHub CLI: `gh pr create --body` inline strings choke on parentheses/braces/UTF-8; always pass `--body-file` (temp file), and remember `gh api` ignores `-R` (use the `GH_REPO` env var). Interactive-ish flows (`gh auth refresh`) need `-h github.com` or they fail non-interactively.

## Useful prompts / techniques

- Data gaps: “run `pnpm run data -- --game <id> --verbose` and summarize logged gaps before touching curated JSON.”
- Branding of sprites never relies on unofficial CDNs — check the URLs each entry stores.

## Accessibility & v0.2.0 UI Patterns

### 1. Type-Color Chip Contrast (`public/data/types.json`)
WCAG 2.1 AA requires **4.5:1** for normal badge text. Against `#FFFFFF`, only `dark` (`#5f636d`, `6.01:1`) passes:

| Type | Hex | vs `#FFFFFF` | AA Status | Recommended Fix |
| --- | --- | --- | --- | --- |
| normal | `#9299a1` | 2.88:1 | FAIL | Use `#111827` text (`6.16:1`) |
| fighting | `#ef6239` | 3.24:1 | FAIL | Use `#111827` text (`5.47:1`) |
| flying | `#8fa8de` | 2.38:1 | FAIL | Use `#111827` text (`7.45:1`) |
| poison | `#b054cf` | 4.19:1 | FAIL | Darken bg to `#943eb0` (`>= 4.5:1` w/ `#FFFFFF`) |
| ground | `#d97845` | 3.12:1 | FAIL | Use `#111827` text (`5.68:1`) |
| rock | `#c5b48c` | 2.04:1 | FAIL | Use `#111827` text (`8.69:1`) |
| bug | `#92bc2c` | 2.22:1 | FAIL | Use `#111827` text (`7.98:1`) |
| ghost | `#8971b6` | 4.12:1 | FAIL | Darken bg to `#71599c` (`>= 4.5:1` w/ `#FFFFFF`) |
| steel | `#5a8ea1` | 3.61:1 | FAIL | Use `#111827` text (`4.92:1`) |
| fire | `#ff7043` | 2.74:1 | FAIL | Use `#111827` text (`6.46:1`) |
| water | `#42a1f1` | 2.76:1 | FAIL | Use `#111827` text (`6.42:1`) |
| grass | `#67c155` | 2.25:1 | FAIL | Use `#111827` text (`7.89:1`) |
| electric | `#f7c531` | 1.62:1 | FAIL | Use `#111827` text (`10.97:1`) |
| psychic | `#f96e9e` | 2.71:1 | FAIL | Use `#111827` text (`6.55:1`) |
| ice | `#7ecdf7` | 1.76:1 | FAIL | Use `#111827` text (`10.11:1`) |
| dragon | `#53a4cf` | 2.77:1 | FAIL | Use `#111827` text (`6.40:1`) |
| dark | `#5f636d` | 6.01:1 | PASS | Keep `#FFFFFF` text |
| fairy | `#ef8fea` | 2.15:1 | FAIL | Use `#111827` text (`8.27:1`) |

### 2. Focus-Visible & Keyboard Navigation (v0.2.0 Team Builder)
- **Focus-visible:** All interactive controls (picker cards, team slots, type filter chips) must use `:focus-visible` with a `2px solid` high-contrast ring and `2px` offset; never suppress `outline` without a visible replacement.
- **Picker & team slots:** Support `ArrowLeft`/`ArrowRight`/`ArrowUp`/`ArrowDown` roving `tabindex` inside the 6-slot team grid and picker list, `Enter`/`Space` to select/assign, and `Escape` to close modals/popovers and return focus to the trigger.

### 3. Sprite Alt-Text & Reduced Motion
- **Sprites:** Use descriptive `alt="<Pokemon Name> sprite"` (or `alt="<Pokemon Name> shiny sprite"`) on standalone/card images; use `alt=""` with `aria-hidden="true"` when adjacent text already names the Pokémon.
- **Reduced motion:** Wrap all planned smooth transitions and hover/slot animations in `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { animation-duration: 0.01ms !important; transition-duration: 0.01ms !important; } }`.
