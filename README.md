# GitHub Agent Swarm

**A year of GitHub activity, cultivated by a swarm of symbolic drones.**

Signal Bloom is the owner-selected flagship. Real contribution dates bloom into geometric flowers whose colour and detail reflect activity. The drones are artistic metaphors, not agents performing GitHub actions.

## Signal Bloom

<!-- The missing space in the first media query of each picture is deliberate: GitHub is reported to rewrite the spaced form for readers with a fixed theme and drop the motion condition. -->
<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme:dark)" srcset="concepts/agent-swarm/exports/official/bloom-official-dark-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="concepts/agent-swarm/exports/official/bloom-official-light-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="concepts/agent-swarm/exports/official/bloom-official-dark.svg">
  <img src="concepts/agent-swarm/exports/official/bloom-official-light.svg" width="100%" alt="Signal Bloom: official GitHub contribution calendar for AdityaSreevatsaK">
</picture>

[Dark GIF](concepts/agent-swarm/exports/official/bloom-official-dark.gif) · [Light GIF](concepts/agent-swarm/exports/official/bloom-official-light.gif) · [Static dark](concepts/agent-swarm/exports/official/bloom-official-dark-still.svg) · [Static light](concepts/agent-swarm/exports/official/bloom-official-light-still.svg) · [Dated calendar data](concepts/agent-swarm/exports/official/calendar.json)

Seven fixed daily bands: **1–2, 3–6, 7–14, 15–24, 25–49, 50–99 and 100+**. The official GitHub GraphQL calendar refresh is scheduled daily at 02:27 UTC (07:57 IST). [First successful publication: 20 December 2026](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/runs/50601315810). The owner authorised anonymous contribution aggregates already exposed on the public profile; no private repository metadata is requested. See the dated calendar JSON for current scope and totals. A failed refresh retains the previous assets.

## Other designs

[Observed public events](concepts/agent-swarm/exports/account/bloom-events-dark.gif) · [Commits only](concepts/agent-swarm/exports/account/bloom-commits-dark.gif) · [Synthetic demo](concepts/agent-swarm/exports/bloom-events-dark.gif)

### Swarm Forge

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme:dark)" srcset="concepts/agent-swarm/exports/account/forge-dark-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="concepts/agent-swarm/exports/account/forge-light-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="concepts/agent-swarm/exports/account/forge-dark.svg">
  <img src="concepts/agent-swarm/exports/account/forge-light.svg" width="100%" alt="Forge progressively assembles observed dates">
</picture>

[Dark GIF](concepts/agent-swarm/exports/account/forge-dark.gif) · [Light GIF](concepts/agent-swarm/exports/account/forge-light.gif) · [Static dark](concepts/agent-swarm/exports/account/forge-dark-still.svg) · [Static light](concepts/agent-swarm/exports/account/forge-light-still.svg)

### Swarm Relay

<picture>
  <source media="(prefers-reduced-motion: reduce) and (prefers-color-scheme:dark)" srcset="concepts/agent-swarm/exports/account/relay-dark-still.svg">
  <source media="(prefers-reduced-motion: reduce)" srcset="concepts/agent-swarm/exports/account/relay-light-still.svg">
  <source media="(prefers-color-scheme: dark)" srcset="concepts/agent-swarm/exports/account/relay-dark.svg">
  <img src="concepts/agent-swarm/exports/account/relay-light.svg" width="100%" alt="Relay delivers repository-specific signals">
</picture>

[Dark GIF](concepts/agent-swarm/exports/account/relay-dark.gif) · [Light GIF](concepts/agent-swarm/exports/account/relay-light.gif) · [Static dark](concepts/agent-swarm/exports/account/relay-dark-still.svg) · [Static light](concepts/agent-swarm/exports/account/relay-light-still.svg)

These alternatives use the fixed, incomplete 18 November 2026 public event snapshot, not official contribution totals. The separately labelled synthetic examples and earlier geometric/miniature-robot designs are retained in the [design gallery](concepts/agent-swarm/README.md).

## Run locally

Node.js 20 or 22, no npm installation or token for offline rendering. From a clone of this repository:

```powershell
node concepts/agent-swarm/build.mjs
node concepts/agent-swarm/build.mjs --account
node concepts/agent-swarm/build-official.mjs
node concepts/agent-swarm/serve.mjs
```

Open http://127.0.0.1:8000/ for Signal Bloom (select **Official GitHub contributions**), /compare.html for Forge and Relay, or /preview.html for the interactive legacy inspector. The server binds to loopback only. Official rendering reads the committed calendar; a fresh collection is not needed. The charts above follow your colour theme and switch to stills when your system asks for reduced motion.

## Documentation

| Document | Purpose |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Mandatory dynamic state checks and engineering rules |
| [Project state and roadmap](docs/PROJECT_STATE.md) | Verified baseline, limitations and priorities |
| [Architecture](docs/ARCHITECTURE.md) | Modules, formats, flow and design invariants |
| [Operations](docs/OPERATIONS.md) | Build, test, CI, refresh, troubleshooting and acceptance |
| [Data contracts](docs/DATA_CONTRACT.md) | Validation, coverage and privacy semantics |
| [Decision and migration history](docs/MIGRATION.md) | Original vision, evolution, failures and lessons |
| [Design gallery](concepts/agent-swarm/README.md) | All modes and local preview entry points |

MIT licensed. The official refresh has been published successfully; scheduled execution beyond the recorded first manual run, GitHub-proxied playback, mobile visual acceptance, reusable Action, profile installation and stable release remain separate verification or delivery milestones. See project state for evidence and current priorities.
