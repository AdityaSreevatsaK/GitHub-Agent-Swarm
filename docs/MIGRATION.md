# Project vision, evolution and decision history

This file is historical evidence; consult [project state](PROJECT_STATE.md) and [AGENTS.md](../AGENTS.md) for current operating guidance.

## Original vision

The [original Studio brief](prompts/03-agent-swarm.md) asked for an original AI-engineering-inspired visual metaphor, not a reskinned contribution snake or stats card. Repositories were task hubs and tiny coordinated agents carried symbolic packets for GitHub events. Requirements: deterministic finite-state animation, graceful motion, 10–18 second loop, compact README format, two distinct styles, source-backed dates, clear legend, dark/light, browser inspection, reduced-motion/static fallback, tests for empty/bursty/invalid data and no paid services or fabricated activity. Initial Python/ SVG or Pillow suggestion was exploratory; implementation chose dependency-free Node ESM, custom GIF and HTML.

## Evolution

| Date / evidence | Decision and outcome |
| --- | --- |
| November 2026, [Studio PR #3](https://github.com/AdityaSreevatsaK/GitHub-Activity-Studio/pull/3) | Geometric and miniature robots were visually interpreted as attacking cells. Retain them for comparison; Forge builds the whole chart, Relay sends genuine repo-specific signals without erasing cells. |
| 18 Nov, [Studio PR #6](https://github.com/AdityaSreevatsaK/GitHub-Activity-Studio/pull/6) | Explore Signal Bloom: pollinator drones cultivate flowers on observed dates. Separate events/commits, both themes and static fallbacks. Fixed public REST snapshot used; not official graph. |
| 9 Dec, [standalone PR #1](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/pull/1) | Owner selected Signal Bloom and provided canonical public repo. Extract pinned Studio commit `72c6377c4909c7ef64d60da5b68f4d371567a1e3` (parent `5e1f9b1fff4ee1958dece5d6fb7db2c51781991b`). Preserve paths, 83 original export blobs, fixture and MIT licence; adapt local root route, tests and standalone CI. Squash merge `ec3d8c1cf79157345b116dad1c4343f42f2e7d9b`. |
| 9 Dec, [Studio PR #7](https://github.com/AdityaSreevatsaK/GitHub-Activity-Studio/pull/7) | Studio becomes historical routing hub for Agent Swarm. PRs #3/#6 closed unmerged after extraction; branches retained. Engineering-Control-Centre registry updated to standalone canonical destination (PR #10, per project closeout history). No duplicated runtime dependency. |
| 9 Dec, [PR #2](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/pull/2) | Owner requested removal of visual footer and finer intensity, including 100+. Seven fixed event bands and distinct palette/petals; commits-only unchanged. Preserve accessible provenance and docs; regenerate all 24 Bloom exports. Temporary regeneration workflow succeeded and was removed from final tree. |
| 20 Dec, [PR #3](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/pull/3) | Adopt independent official daily GraphQL aggregates and daily refresh, adapting collector design from GitHub-Constellation. Do not manufacture event records from daily totals; retain historical event comparisons. |
| 20 Dec, [first live smoke](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/runs/50600608092) | GitHub returned restricted/unverified visibility; initial guard refused publication. Revised to require explicit opt-in for consistent anonymous profile-visible counts, preserve failure on unknown/contradictory fields. [Guard test run](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/runs/50600764690) succeeded as a blocked path, not a render. Four-platform CI passed. |
| 20 Dec, [first live refresh](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/runs/50601315810) | Owner set repository variable; manual collect and publish both passed. Seven outputs on master at `5fe04205efa864f593b1b4bf8a26ddc91ea4dee0`. README promotion and documentation consolidated in PR #4. |

## Lessons and constraints

- Visual metaphors must preserve contributions, not imply damage or real autonomous operations. Clean art does not justify hiding provenance; use accessible metadata and supporting documentation.
- Observed public REST activity is incomplete; official GraphQL counts are separate daily aggregates. Never claim observed event total equals contribution total. Historical snapshot's 40-per-repo cap matters.
- Absolute bands preserve cross-day meaning; avoid adaptive thresholds that shift existing visual semantics. 100+ currently saturates for very busy days; evaluate legibility without silently changing owner-approved design.
- Separate SVG and raster renderers require shared data semantics, byte checks and actual visual comparison. Valid GIF metadata is not proof of GitHub-proxied playback. Preserve Windows LF determinism.
- Privacy guards are success criteria, not obstacles to bypass. A green run with skipped upload/publish is not a successful refresh. Record the actual published commit and dated snapshot.
- Render/verify before publishing; isolate write permission and allowlist files. A non-fast-forward failure is safer than overwriting newer master. Do not claim auto-scheduled operation from a single manual run.
- Historical brief and migrations capture decisions at the time, not current tasks. Future agents must inspect live state and update impacted documentation rather than resurrecting old branch constraints.

- Actions maintenance, 20 December 2026: retire legacy migration push and branch-specific live PR smoke; use bounded snapshot-only handoff rather than uploading generated media. Preserve separate permissions, all four CI checks, exact verification and Git rollback; no storage purchase. See operations for observed inventory and follow-up verification.
