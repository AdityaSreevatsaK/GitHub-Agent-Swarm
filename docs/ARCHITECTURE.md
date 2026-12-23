# Architecture

Node.js 20/22 ES modules, standard library, native fetch, vanilla HTML/CSS/JavaScript and custom indexed-colour GIF/LZW encoding. No package.json, npm dependencies, Python, database, paid API, LLM, hosted frontend or remote render service is required. GitHub Actions runs builds and publishes generated files to Git. Rendering itself is offline.

## Data flows

```text
v1 event snapshot -> normaliseSnapshot / makeScene -> calendarData
  -> geometric/robots (calendar.mjs + calendar-gif.mjs)
  -> makeStory -> Forge / Relay (swarm-stories.mjs)
  -> bloomScene(events | commits) -> Signal Bloom

v2 official GraphQL calendar -> validated daily aggregates
  -> officialBloomScene -> Signal Bloom

Both Bloom inputs -> renderBloomSvg / renderBloomGif
  -> dark/light GIF + animated SVG + still SVG
```

v1 carries event IDs and repository associations. v2 carries dates/counts only. The 53-week grid (Sunday start, 371 positions) ends its measured window on the snapshot's UTC date; unused future cells are not fabricated counts. Historical v1 calendar counts deduplicated events, not sum of units. Official v2 includes each in-window day, including zeros; both source types use the same layout but never the same data semantics. See [data contract](DATA_CONTRACT.md).

## Repository map

Paths below relative to `concepts/agent-swarm/` unless stated.

| Module | Responsibility |
| --- | --- |
| `scene.mjs` | v1 input validation, deduplication, escaping, finite-state task model, early SVG renderer |
| `calendar.mjs` | UTC window filtering, date-to-cell mapping, repo ranking, time-stratified jobs, geometric/robot calendar SVG |
| `calendar-gif.mjs` | Native raster calendar renderer for geometric/robots |
| `gif.mjs` | Earlier renderer, indexed palette, shared LZW encoder/decoder, GIF metadata |
| `swarm-stories.mjs` | Source-backed repository schedules, Forge and Relay scene/state, SVG/GIF renderers; validated event hyperlinks |
| `signal-bloom.mjs` | Event/commit and separate official scene adapters, fixed tier style map, pollinator choreography, both rendering paths |
| `official-calendar.mjs` | GraphQL two-window collection, bounded retries, visibility/date validation, persisted v2 validator |
| `refresh-account.mjs` | Optional public REST event collection (manual, independent of official refresh) |
| `build.mjs` | Offline v1 asset generation and byte verification; demo, account, showcase or custom input/output |
| `build-official.mjs` | Owner-only official CLI; collect/validate snapshot-only or render and verify exactly seven outputs |
| `showcase.mjs` | Deterministic rich synthetic fixture |
| `serve.mjs`, `server-paths.mjs` | Local HTTP preview, allowlist, realpath checks, security headers |
| `bloom.html`, `compare.html`, `preview.html`, `showcase.html` | Flagship, alternatives comparison, interactive inspector, fictional showcase |
| `tests/*.test.mjs` | Node built-in test runner; validation, provenance, deterministic bytes, choreography, GIF, preview/server and collectors |
| `data/`, `exports/` | Historical source/provenance and generated files |
| Root `shared/fixtures/demo-activity.json` | Tiny synthetic event fixture |
| Root `.github/workflows/` | Offline matrix CI and official refresh/publication |

## Rendering and interaction

- Signal Bloom: four pollinator drones, up to 12 selected active-date targets, cumulative flowering across all source-active dates. No cell erasure. Events and official counts share seven bands (1–2, 3–6, 7–14, 15–24, 25–49, 50–99, 100+); commits-only uses 1, 2, 3–4, 5+. The top band is capped visually, not numerically. Colour, petal count and radius distinguish tiers; some upper tiers share a radius to avoid overcrowding.
- The Signal Bloom animated SVG is the README image and has its own layout and choreography (`MOTION_LAYOUT`, `SWEEP`): larger type, drones with trails, flowers that pop open on their dates, a progress bar and day counter, then a return pass from 10.5 s to 13.6 s that makes each open flower swell once. The return pass adds no dates or counts. All flowers fade together at the loop point. Stills and GIFs keep their earlier layout.
- Forge builds all observed cells left to right; five leading repository teams follow their own recorded dates. Relay keeps the calendar visible and animates up to five genuine dates per team. Both use four intensity bands (1–2, 3–6, 7–24, 25+).
- Historical geometric/robots show up to five repository hubs and ten jobs (courier plus builder). The heatmap still includes all in-window observations. Earlier low-level scene rendering also remains tested.
- SVGs use 1120 × 350; GIFs use 800 × 250, 14-second looping animation. Bloom and Forge/Relay use 56 frames; geometric/robots use 70. Raster and SVG share the data model but draw independently for legibility. SVG title/description, still fallbacks and demo labels remain. Neither the GIFs nor the SVGs (SMIL animation) can honour reduced motion themselves, so the root README selects stills through `<picture>` media queries.
- Bloom preview reads local generated assets and official calendar metadata; official mode is enabled only for account source when the file loads. Default metric is historical events. Query parameters select source/theme/format/metric; reduced-motion defaults to still. Compare supports account/demo, themes and formats. Legacy inspector supports playback/scrub and keyboard date selection with bounded source links.

## Security boundaries

Rendering does not access GitHub; collector and publisher do. The local server listens on 127.0.0.1:8000, accepts GET/HEAD, serves only four preview pages plus allowed image/JSON types under exports, resolves symlinks, rejects other paths and sets CSP and no-store headers. Preserve DOM text handling, XML escaping and source-link checks. Credentials never enter snapshots or output. Official publication uses a separate contents-write job only on canonical master; no fork/PR publication. See [operations](OPERATIONS.md) for workflow details.

The official workflow hands off a bounded base64 calendar job output, not an Actions artefact. The separate write job validates, renders and verifies before committing. No cache or external storage is required.
