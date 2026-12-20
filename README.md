# GitHub Agent Swarm

**A year of GitHub activity, cultivated by a swarm of symbolic drones.**

Signal Bloom is the owner-selected flagship. Every source-observed date blooms into a geometric flower; size, colour and petal count reflect recorded activity. The drones are an artistic metaphor, not real AI agents performing GitHub actions.

## Signal Bloom

![Signal Bloom: observed public events for AdityaSreevatsaK](concepts/agent-swarm/exports/account/bloom-events-dark.gif)

[Light animation](concepts/agent-swarm/exports/account/bloom-events-light.gif) · [Static dark](concepts/agent-swarm/exports/account/bloom-events-dark-still.svg) · [Static light](concepts/agent-swarm/exports/account/bloom-events-light-still.svg) · [Commits-only animation](concepts/agent-swarm/exports/account/bloom-commits-dark.gif) · [Synthetic demo](concepts/agent-swarm/exports/bloom-events-dark.gif)

**Data provenance:** the committed 18 November 2026 snapshot contains 859 distinct observed public events over 82 dates, with 31 repositories represented by activity and 42 repository metadata entries. It includes 327 PR openings, 259 PR merges, 114 issue openings and 159 authored default-branch commit records (17 commit dates). These are not official GitHub contribution totals; blank dates mean no collected matching event. The original snapshot is fixed and incomplete. No activity is invented. The demo fixture is separately labelled synthetic.

Signal Bloom uses seven fixed daily event bands: **1–2, 3–6, 7–14, 15–24, 25–49, 50–99 and 100+**. Colour and flower detail distinguish the bands; commits-only retains its own 1, 2, 3–4 and 5+ scale. The visual footer disclaimer has been removed; the provenance and limitations above still apply.

## Official contribution calendar

A separate Signal Bloom mode renders GitHub GraphQL daily contribution counts with the same seven intensity bands. It does not manufacture event IDs, commits or repository activity. The existing event and commits-only snapshots remain historical comparisons.

Once published, the official calendar is available via the local preview's **Official GitHub contributions** option and the [generated output directory](concepts/agent-swarm/exports/official). The daily refresh workflow uses the repository-scoped Actions token and refuses restricted or incomplete results by default. If GitHub exposes anonymous private activity counts on the public profile, the owner must explicitly set repository Actions variable `ALLOW_PUBLIC_PROFILE_AGGREGATES=true` to authorise those profile-visible aggregate totals; no private repository metadata is requested. Existing assets remain intact on failure. The first successful live publication must be verified independently.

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

Early-access source project. All original GIFs are 800 × 250, 56 frames, 14-second loops. GIF playback does not adapt to reduced-motion preferences; choose the static alternatives. Actual GitHub-proxied playback, small-screen readability and visual accessibility remain manual acceptance checks. Official-calendar refresh is configured separately; successful live publication must be verified in Actions. No reusable Action, release or profile installation is claimed.

MIT licensed. The original Studio history is retained at [PR #3](https://github.com/AdityaSreevatsaK/GitHub-Activity-Studio/pull/3) and [PR #6](https://github.com/AdityaSreevatsaK/GitHub-Activity-Studio/pull/6).
