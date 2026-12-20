# Agent Swarm design gallery

The canonical repository is [GitHub Agent Swarm](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm). This gallery documents modes and local interaction. Use the [root README](../../README.md), [architecture](../../docs/ARCHITECTURE.md), [operations](../../docs/OPERATIONS.md) and [project state](../../docs/PROJECT_STATE.md) for implementation and current status.

## Signal Bloom (flagship)

Four symbolic pollinator drones cultivate a 53-week activity garden. All active dates bloom and remain intact. Seven absolute bands distinguish daily official contributions or observed events; commits-only uses its separate scale. Clean artwork, both themes, animated GIF/SVG and accessible stills.

![Official contribution calendar](exports/official/bloom-official-dark.gif)

[Light GIF](exports/official/bloom-official-light.gif) · [Dark still](exports/official/bloom-official-dark-still.svg) · [Light still](exports/official/bloom-official-light-still.svg) · [Calendar data](exports/official/calendar.json)

The official mode uses validated GitHub daily aggregates, including anonymous profile-visible counts only with owner consent. The historical comparisons below use the 18 November 2026 public event snapshot, not official contribution totals. No drones actually perform GitHub actions.

[Observed events GIF](exports/account/bloom-events-dark.gif) · [Light events](exports/account/bloom-events-light.gif) · [Commits-only GIF](exports/account/bloom-commits-dark.gif) · [Synthetic Bloom](exports/bloom-events-dark.gif)

## Supported alternatives

| Swarm Forge | Swarm Relay |
| --- | --- |
| ![Forge builds observed cells](exports/account/forge-dark.gif) | ![Relay delivers repository signals](exports/account/relay-dark.gif) |
| [Light](exports/account/forge-light.gif) · [Still](exports/account/forge-dark-still.svg) | [Light](exports/account/relay-light.gif) · [Still](exports/account/relay-dark-still.svg) |

Forge constructs all observed dates, while Relay preserves the grid and sends bounded packets to real repository-specific dates. Both use the historical public event snapshot and are not automatically refreshed.

## Historical prototypes

| Geometric | Miniature robots |
| --- | --- |
| ![Geometric historical design](exports/account/geometric-dark.gif) | ![Robot historical design](exports/account/robots-light.gif) |
| [Still](exports/account/geometric-dark-still.svg) | [Still](exports/account/robots-light-still.svg) |

These illustrate paired courier/builder tasks but were superseded because movement could appear destructive. They remain deterministic, tested comparisons.

## Synthetic examples (not account activity)

| Small fixture | Rich synthetic showcase |
| --- | --- |
| ![Synthetic geometric](exports/geometric-dark.gif) | ![Synthetic showcase geometric](exports/showcase/geometric-dark.gif) |
| ![Synthetic robots](exports/robots-light.gif) | ![Synthetic showcase robots](exports/showcase/robots-light.gif) |

The small fixture contains ten events; showcase contains 327 fictional events across 187 dates. Both are separate from real data. No synthetic events are published as account activity.

## Local preview

Run `node concepts/agent-swarm/serve.mjs` from the standalone repository root, then open:

| Route on http://127.0.0.1:8000 | Controls |
| --- | --- |
| / or /bloom.html | Account/demo, event/commit/official (account only, when calendar metadata loads), dark/light, GIF/still. Defaults to events; reduced motion defaults to still. |
| /bloom.html?metric=official | Request official metric after metadata loads; falls back to events if unavailable. |
| /compare.html | Forge/Relay side by side, account/demo, dark/light, animation/still. |
| /preview.html | Legacy inspector, four historical/alternative modes, playback/pause/scrub, keyboard date selector, bounded public event links. |
| /showcase.html | Rich fictional geometric/robot gallery. |

[Build and validation instructions](../../docs/OPERATIONS.md). The gallery reads local exports, not a live browser API. SVG/HTML playback is not proof of GitHub image-proxy playback. Check actual README display and mobile scaling before profile installation or release.

Example embed (use only after owner approval for a profile change):

```markdown
![Signal Bloom](https://raw.githubusercontent.com/AdityaSreevatsaK/GitHub-Agent-Swarm/master/concepts/agent-swarm/exports/official/bloom-official-dark.gif)
```

For source details see [data contract](../../docs/DATA_CONTRACT.md); for original requirements and design rationale see [decision history](../../docs/MIGRATION.md).

Maintainers: follow the [standing coordination synchronisation requirement](../../AGENTS.md#standing-coordination-synchronisation) after material project changes. Keep private coordination records out of public source.
