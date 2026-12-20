# GitHub Agent Swarm

**A year of GitHub activity, cultivated by a swarm of symbolic drones.**

Signal Bloom is the owner-selected flagship. Every source-observed date blooms into a geometric flower; size, colour and petal count reflect recorded activity. The drones are an artistic metaphor, not real AI agents performing GitHub actions.

## Signal Bloom

![Signal Bloom: official GitHub contribution calendar for AdityaSreevatsaK](concepts/agent-swarm/exports/official/bloom-official-dark.gif)

[Light animation](concepts/agent-swarm/exports/official/bloom-official-light.gif) · [Static dark](concepts/agent-swarm/exports/official/bloom-official-dark-still.svg) · [Static light](concepts/agent-swarm/exports/official/bloom-official-light-still.svg) · [Calendar data](concepts/agent-swarm/exports/official/calendar.json)

Signal Bloom uses seven fixed daily intensity bands: **1–2, 3–6, 7–14, 15–24, 25–49, 50–99 and 100+**. Colour and petal detail distinguish the bands.

**Data provenance:** GitHub GraphQL daily contribution aggregates, refreshed by the [official calendar workflow](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/workflows/official-calendar-refresh.yml) each day at 02:27 UTC. First successful publication: [20 December 2026](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/runs/50601315810). The owner has authorised profile-visible anonymous contribution totals; no private repository metadata or individual events are inferred. The dated calendar JSON records the actual collection scope and totals. Existing assets remain intact on failed refreshes.

## Historical activity comparisons

[Observed public events](concepts/agent-swarm/exports/account/bloom-events-dark.gif) · [Commits-only animation](concepts/agent-swarm/exports/account/bloom-commits-dark.gif) · [Synthetic demo](concepts/agent-swarm/exports/bloom-events-dark.gif)

The fixed 18 November 2026 snapshot contains 859 observed public events over 82 dates. It is incomplete and is not the official contribution tally. Commits-only retains its separate 1, 2, 3–4 and 5+ scale. The synthetic demo is separately labelled. The local preview offers all three real-account metrics.

## Alternative modes

| Swarm Forge | Swarm Relay |
| --- | --- |
| ![Forge progressively assembles observed dates](concepts/agent-swarm/exports/account/forge-dark.gif) | ![Relay delivers repository-specific signals](concepts/agent-swarm/exports/account/relay-dark.gif) |
| [Static](concepts/agent-swarm/exports/account/forge-dark-still.svg) | [Static](concepts/agent-swarm/exports/account/relay-dark-still.svg) |

Earlier geometric and miniature-robot prototypes are retained for historical comparison in the [technical guide](concepts/agent-swarm/README.md).

## Run locally

Node.js 20 or 22. No npm packages, external rendering services or credentials are required for offline builds.

```powershell
node concepts/agent-swarm/build.mjs
node concepts/agent-swarm/build.mjs --account
node concepts/agent-swarm/serve.mjs
```

Open http://127.0.0.1:8000/ for Signal Bloom, /compare.html for Forge and Relay, or /preview.html for the legacy interactive inspector. Switch themes, data sources, metric and still/animated formats in Bloom. The server binds to loopback only.

```powershell
node --test concepts/agent-swarm/tests/*.test.mjs
node concepts/agent-swarm/build.mjs --verify
node concepts/agent-swarm/build.mjs --account --verify
```

CI verifies deterministic exports on Windows and Ubuntu using Node.js 20 and 22. The renderer also accepts a normalised snapshot via `--input path/to/snapshot.json --out path/to/output`. The optional account collector is read-only; its coverage limits and manual refresh commands are in the technical guide.

## Documentation

- [Technical guide](concepts/agent-swarm/README.md)
- [Input contract](docs/DATA_CONTRACT.md)
- [Original concept brief (historical)](docs/prompts/03-agent-swarm.md)
- [Data provenance](concepts/agent-swarm/data/PROVENANCE.json)
- [Agent and contributor guidance](AGENTS.md)
- [Migration record](docs/MIGRATION.md)

## Status and limitations

Early-access source project. All original GIFs are 800 × 250, 56 frames, 14-second loops. GIF playback does not adapt to reduced-motion preferences; choose the static alternatives. Actual GitHub-proxied playback, small-screen readability and visual accessibility remain manual acceptance checks. The first official-calendar refresh and publication succeeded on 20 December 2026; future scheduled runs remain subject to GitHub Actions availability. No reusable Action, release or profile installation is claimed.

MIT licensed. The original Studio history is retained at [PR #3](https://github.com/AdityaSreevatsaK/GitHub-Activity-Studio/pull/3) and [PR #6](https://github.com/AdityaSreevatsaK/GitHub-Activity-Studio/pull/6).
