# Progress

Last updated: 2026-11-18

## Current version: v0.5.0 released (2026-12-09)

**Status:** v0.4.0 «Moves & offensive coverage» is **released** — owner approved it on
2026-11-18; tag `v0.4.0` @ `5cdacef`, GitHub release published and the milestone closed.
All four tasks (T4.1–T4.4, issues #54–#57) merged via PRs #63–#67; the session also shipped
the pixel-cozy v2 «Pergamino» identity (PRs #59–#62). Next up: v0.5.0 "Encounters & curated
data".

| Milestone                        | %    | Notes                                                                                              |
| -------------------------------- | ---- | -------------------------------------------------------------------------------------------------- |
| v0.1.0 scaffold/docs/CI/pipeline | 100% | released 2026-11-10 · tag @ 6f373fb (historical PR #1 merge)                                       |
| v0.2.0 team builder core         | 100% | released 2026-11-10 · tag @ 45e5267 (includes drawer-in-place + artwork-only fixes)                |
| v0.3.0 team analysis             | 100% | released 2026-11-10 · tag @ 86bfd39 (analysis layer, defensive table, radar+roles, suggestions v1) |
| v0.4.0 moves/offense             | 100% | released 2026-11-18 · tag @ 5cdacef (moves pipeline, picker + share v2, coverage, abilities)       |
| v0.5.0 encounters UI             | 100% | released 2026-12-09 (encounters + curated Gen 1–3, 19 editions, «Revista»)                         |
| v0.6.0 gym leaders               | 0%   | data-model issue #5 opened                                                                         |
| v1.0.0 share/polish              | 0%   |                                                                                                    |

## Done 2026-12-06 — Where to find + evolution family (v0.5.0 content)

- T5.2 (#73) and T5.3 (#71) on one PR: `WhereToFind` + `EvolutionStrip` in the sheet,
  `src/lib/evolution.ts`; 224 unit tests, 18 e2e. With this, v0.5.0 content is complete
  apart from curated data (#2–#4): the MINOR tag still needs owner approval.

## Done 2026-11-21 — 14 editions + second UX batch

- Merged: #98–#102 (UX-01…UX-05), #103 (11 more games, Gen 1–6: 14 editions), #104
  (UX-06/UX-08 index filters), #105 (UX-12 example team), #106 (UX-15 404), #107 (V1-01
  Showdown import/export), #108 (UX-14 report data), #109 (UX-13 “Cómo calculamos”).
- Open at the end of the session: #110 (UX-10/UX-11 phone strip + action bar), #111 (UX-07
  coverage ideas) — green locally, waiting for CI.
- Still to do: UX-09 compare (#85), UX-16 audit (#92), UX-17 user test (#93, needs people),
  V1-02 saved teams (#95), V1-03 share image (#96), V1-04 PWA (#97), Gen 7+.
- Suite: ~208 unit tests, 14 e2e (desktop + Pixel 5).

## Done 2026-11-20 — UX backlog created + first five fixes

- 21 issues opened from the UX review: #77–#93 (UX-01…UX-17) and #94–#97 (v1.0 Showdown,
  saved teams, share image, PWA), with milestones v0.5.0 / v1.0.0. Not on the Projects board
  yet (`gh` lacks the `project` scope).
- Stacked PRs, merge in order: #98 (UX-01 open/undo) → #99 (UX-02 choose replacement) →
  #100 (UX-03 index marker) → #101 (UX-04 tab counts) → UX-05 shared data cache.
- Suite: 181 unit tests in 18 files, 8 e2e (desktop + Pixel 5).

## Done 2026-11-19 — Visual identity v3 «Revista» (ADR-012)

- Team decision after the design exploration: strategy-magazine personality + anvil-Pokédex
  logo. Tokens re-valued in `src/styles/global.css` (names kept, new `magenta-*` ramp),
  Anton + Archivo, masthead/footer, magazine-cover landing, edition cards, edition opener,
  **Tu sexteto** team sheet, index + analysis tabs workbench, "Lo que más duele".
- Stacked on the Spanish-names branch; one PR (exception to ADR-009's size budget, asked for
  by the team to review the whole look at once).

## Done 2026-11-18 (late) — Spanish names fix (pre-v0.5.0)

- Pokédex list type chips localized (were raw slugs: `WATER`, `GROUND`).
- Location names localized through `scripts/lib/place-names.ts` + curated
  `data/curated/place-names.json`: 309 location areas, only 11 still in English
  (unverified official names: Team Rocket HQ, Desert Underpass, Altering Cave, Jagged Pass,
  New Mauville, Desert Ruins, Island Cave, Ancient Tomb, Marine Cave, Terra Cave). English
  side now says `Route N`. Datasets regenerated; 168 unit tests in 15 files.
- Design exploration for the next UI pass lives outside the repo (two boards shared with
  the owner); no UI direction change is decided yet.

## Done this session (2026-11-10 → 18 — v2 «Pergamino» + v0.4.0 content complete)

- **Pixel-cozy v2 «Pergamino»** (PRs #59–#62, ADR-008 revision): field-journal landing,
  shared `SiteHeader`/`SiteFooter` from `Base.astro`, game workbench with paper sheets and
  the in-place drawer, calm paper analysis panels and solid canonical type chips.
  `useLang` follows the in-page language toggle without hydration mismatches; legacy
  `bark-*`/`parchment-*` aliases and the `dither` utility are gone. Product truth in
  `PRODUCT.md`, surface contract in `.impeccable/surfaces/home.md`.
- **PR #63 (T4.1, #54):** moves pipeline — version-group-filtered learnsets
  `[moveId, method, level]` per Pokémon plus a pruned move dictionary (EN/ES name,
  game-accurate type/power/accuracy/PP/class). `past_values` applied per field (Gen-I
  Bite/Karate Chop/Gust Normal; 120-power Thunder/Fire Blast/Blizzard; Gen-III Crunch
  special), Gen 1–3 classes derived from type, Gen-I HM gaps filled from Yellow, Emerald
  Speed Deoxys. `data:check` enforces refs, generations, levels, types and spot facts.
- **PR #64 (T4.4, #57):** abilities dictionary + `inGame` flags; drawer expanders with the
  effect, `oculta`, `no en este juego` and team peers; RB/GS keep no abilities. 9 unit
  tests + `e2e/abilities.spec.ts`.
- **PR #65 (T4.2 part 1, #55):** `src/lib/moves.ts` pure helpers (rows, accent-insensitive
  filters, four-slot toggle with replace-oldest, immutable move map), persisted `moves`
  map + `toggleMove` in the team store, and share **v2**
  (`v2.<game>.<id[:moves]>`; v1 still decodes, `?t=` consumed after seeding).
  18 share cases + 11 move-slot cases.
- **PR #66 (T4.2 part 2, #55):** `MovePicker` in the drawer — four type-colored slots,
  in-place learnset list (search, localized type chips, class/power/accuracy/PP,
  level/TM/tutor/egg), replace-oldest + removal notes, team-only gating; localized type
  labels in the drawer; `e2e/moves.spec.ts` covers the flow and v2 round-trip on desktop
  and mobile widths.
- **PR #67 (T4.3, #56):** `src/lib/coverage.ts` + `OffensiveCoverage` panel — best
  multiplier per member/defender from the picked moves, covered/gaps partition at 2×,
  status and fixed-damage moves excluded; desktop matrix, mobile per-member answers and
  the “Sin golpe súper eficaz” callout. 14 unit cases (incl. Emerald Treecko + Absorb) and
  `e2e/coverage.spec.ts`.
- Suite after the session: **146 unit tests in 13 files** + **8 Playwright e2e**
  (desktop + Pixel 5); `data:check`, build and CI green. Board #54–#57 Done.
- **Release:** owner approved v0.4.0 on 2026-11-18. Tag `v0.4.0` @ `5cdacef`, GitHub release
  published with notes cut from the CHANGELOG and the milestone closed.

## Done in earlier sessions (scaffold → v0.1.0)

- Full `/docs` system, AGENTS.md, community files (README ES/EN, CONTRIBUTING, CoC, MIT).
- Stack scaffold (Astro 5 + React + TS strict + Tailwind 4, pnpm, ESLint+Prettier, Vitest).
- Data pipeline `scripts/build.ts` + `scripts/lib/{process,http,games}.ts` with cache-first polite fetcher.
- **2026 PokeAPI schema adaptation** (the API changed under us mid-session — see docs/DATA_SOURCES.md):
  chart via `past_damage_relations` ("up to and including" semantics) + Gen-I patch table; typing via
  form-level `past_types`; per-version sprite groups (`gold`/`silver`, no `gold-silver` key); per-game
  dex membership (gold-silver = 251 species incl. Kanto).
- Datasets regenerated and verified: magnemite electric-only in RB, electric/steel in GS; clefable
  normal in GS; Steel resists Ghost & Dark in GS; Gen-I quirks patched (bug↔poison 2×, ghost→psychic 0…).
- Curated seeds (`/data/curated`) + SCHEMA doc; 22 vitest tests green; `data:check` green; CI green on PR.
- ES-default landing page reading `games.json` at build time.
- GitHub: labels, milestones, issue/PR templates, **collaborator issues #2–#9**.
- **GitHub Projects v2 Kanban board** (ADR-010, `docs/BOARD.md`): six Status columns
  (Backlog → Done), Priority/Area/Size fields, and all issues #2–#22 classified.
- **Owner directive (2026-11-06) — pixel art + cozy + smaller PRs** (recorded in `docs/PROMPT_CHANGES.md`
  as ADR-008/ADR-009, PR #10): v0.2.0 expanded into PR-sized tasks T2.1–T2.11 (issues #12–#22).

## Done this session (2026-11-08 → 10 — v0.3.0 complete)

- **Carried from the previous stretch (both owner directives from 2026-11-07):**
  - **PR #40 (issue #39):** species visuals = official artwork ONLY (`sprites.official`
    resolver; no modern static renderers) across drawer/picker.
  - **PR #46 (issue #45):** detail drawer expands **in place** under the selected picker
    row (keyboard-anchored past 60 entries, top-block fallback, layout not destroyed by
    scroll; gate respects `prefers-reduced-motion`).
- **PR #47 (T3.1, #41):** `src/lib/analysis.ts` — pure team-analysis layer over each game's
  own `typeChart` (Gen-I quirks for Red/Blue; Steel/Dark added in Gold/Silver+). Disproved a
  stale handoff claim: the `buildTypeChart` pipeline was ALREADY game-accurate (steel immune
  to poison since Gen 2; RB fire→ghost = 1), so zero pipeline changes; proof from the cache
  documented in an issue #41 comment. 11 tests.
- **PR #48 (T3.2, #42):** `DefenseCharts` island + `loadTypeMeta()` in `dex.ts` — mobile
  stacked per-member cards (<md) / desktop attacker × member matrix (≥md), value-coded chips
  (ember ×2/×4, moss resist, dusk ×0/×1) with per-type colored dots, ES/EN aria labels, cozy
  empty state. Values spot-checked vs real charts (Skarmory Gen 3: fire ×2, electric ×2 via
  flying, ground/poison ×0, bug ×¼).
- **PR #49 (T3.3, #43):** `src/lib/roles.ts` + `TeamProfile` island — hand-rolled static SVG
  radar of team average stats (ADR-005: no chart libraries) + documented v1 role heuristic
  per member (sweeper / special-sweeper / wall / tank / support; "other armor ≥55 OR hp ≥90"
  wall rule so Blissey 10/135/255 counts as wall).
- **PR #50 (T3.4, #44):** `src/lib/summary.ts` `summarizeDefenses` suggestions v1 — shared
  weaknesses (≥2 members at ×2+), member immunities, team-wide resists (everybody ≤×½;
  neutral-everywhere deliberately NOT a note) rendered as cozy "Notas" lines (⚠/⬡/▐) inside
  DefenseCharts (no extra data loads). Gen-I fixture: Gengar/Golbat share psychic weakness,
  keep normal immunity, and get NO fighting immunity (repo's GEN1_PATCHES: fighting→ghost
  0.5 in Gen I, 0 from Gen II).
- **PR #52 (docs, self-initiated):** prettier formatting of `docs/KNOWN_ISSUES.md` — it
  landed UNFORMATTED via #51 (owner's own ES-name i18n fix, merged from another workspace
  with its own CHANGELOG entry) and broke `main` CI at Format check; `main` CI + Deploy
  green again after merge.
- Suite after the session: **82 unit tests in 8 files** + 2 Playwright e2e, all green.
- Board #39 / #41–#45 all Done; CHANGELOG [Unreleased] carries artwork/drawer/i18n/analysis
  entries; v0.3.0 milestone closed.

## Done this session (2026-11-07 — session 4: T2.6–T2.10, v0.2.0 finished)

- **PR #33 (T2.6, #17):** Pokémon detail drawer — canonical type badges colored from `/data/types.json`
  (`loadTypeColors`), 6 quantized pixel stat bars, abilities (incl. hidden), dex/height/weight; replaces the
  T2.5 summary panel. Verified in-browser at 360 px.
- **PR #34 (T2.7, #18):** sprite viewer — `src/lib/sprites.ts` formalizes fallback chains
  (game→artwork→home; shiny→game→artwork; animated→game→artwork; artwork→home→game), pixel-kinds render
  `pixelated`, unavailable toggles marked, localized alt text names species + shown kind, `aria-live`
  fallback note; 13 new tests incl. real-JSON invariants (48 tests).
- **PR #35 (T2.8, #19):** team of 6 — pure `toggleMember` (toggle off / append / full→replace oldest) +
  zustand `persist` store (`dexforge-team`, per game); pixel slot frames (pure-CSS empty art), accessible
  slot-remove buttons, drawer team button with `aria-live` result note. 11 tests (59 total).
- **PR #36 (T2.9, #20):** share-by-URL stub — `?t=v1.<game>.<idBase36…>` encode/decode in `src/lib/share.ts`
  (strict decode, sanitized both ways), copy-link button + pixel toast (reduced-motion frozen by global
  CSS), `?t=` seeds the team for the current game. 10 tests (69 total).
- **PR #37 (T2.10, #21):** real Playwright in-repo (`playwright.config.ts`, chromium desktop + Pixel 5
  projects) + `E2E · Chromium` CI job + first full-loop smoke (home → pick Emerald → add 6 → share URL →
  fresh context restores → reload restores). 69 unit tests + 2 e2e green.
- All of #17–#21 closed & Done on the board within their PR cycle; `main` CI + Deploy green after every merge.

## Done this session (2026-11-06)

- PR #10: docs — design direction (ADR-008) + task granularity (ADR-009); PR #11: prettier fix (kept `main` green).
- **PR #24 (merged, CI green pre- and post-merge):** pixel art + cozy foundation —
  design tokens in `src/styles/global.css` (bark/parchment/ember palette, Pixelify Sans + Nunito,
  2px borders, hard offset shadows, `pixelated` + `dither` utilities, focus ring), font links in
  `Base.astro`, landing page fully tokenized, pixel pokéball favicon. 4 files, +142/−58.
- **PR #27:** T2.3 game selector — static `GameSelector` cards from `games.json`, `/juego/<id>` stub pages, ES/EN labels via `data-i18n-pair`.
- **PR #28:** T2.4 picker data layer — `src/lib/dex.ts` (index normalization + accent-insensitive ES/EN/slug/id search), 13 new unit tests (35 total).
- **PR #29:** T2.5 picker React island — ARIA combobox/listbox, full keyboard nav with auto-pagination (60/page), pixel-crisp sprite avatars, ES/EN in-island copy, selected-summary panel (pre-T2.6). Verified in headless Chromium against `pnpm preview`.
- Board workflow: #12/#13/#14/#15/#16 → Done (issues closed; `gh project` needs the `project` scope — granted today via device flow).
- **T2.11 deploy landed (PR #31, ADR-011): owner picked GitHub Pages. Site is LIVE at
  https://hell-over-studios.github.io/dexforge/ and verified in a real browser (picker + search work live).**
  Issues #22/#17→Next; board #22 → Done.
- Lessons learned appended (never merge before CI green; gh CLI quoting/scope pitfalls).

## Next

1. v0.4.0 "Moves & offensive coverage": start with **T4.1 (issue #54, Ready)** — moves data
   pipeline per game; then T4.4 (abilities, independent, Ready), then T4.2 (move picker +
   share v2) and T4.3 (offense matrix) per board order.
2. Keep the board in sync when ROADMAP tasks or milestones change (`docs/BOARD.md`).
3. Registry note for future contributors: `docs/ROADMAP.md` v0.4.0 bullets map 1:1 to the
   T4.x issues.

## Blockers

- None right now — all three MINOR releases are tagged & published; the re-release gate
  only re-arms at v0.4.0 completion (owner approval needed before tagging that one too).
