# Development and operations

## Local development

Clone the standalone repository and use Node.js 20 or 22. Run from repository root (PowerShell or Bash); no npm install. Start with the [AGENTS.md](../AGENTS.md) preflight.

```powershell
node concepts/agent-swarm/build.mjs
node concepts/agent-swarm/build.mjs --account
node concepts/agent-swarm/build-official.mjs
node concepts/agent-swarm/serve.mjs
```

The first command generates demo plus richer showcase; the second generates historical account outputs; the third regenerates official media **offline** using the existing calendar JSON. Server entry: http://127.0.0.1:8000/. Stop with Ctrl+C. Preview routes and all variants are in the [gallery](../concepts/agent-swarm/README.md).

Custom v1 rendering: `node concepts/agent-swarm/build.mjs --input path/to/snapshot.json --out path/to/output --no-showcase`. Use a separate output directory to avoid overwriting tracked demo data. `--account` selects owner snapshot and account output; `--verify` compares existing bytes without writes. Official CLI supports `--out DIR`, `--collect`, `--snapshot-only`, `--verify`, `--verify --if-present`; snapshot-only validates and writes just calendar JSON, and is incompatible with verify. Collect and verify are mutually exclusive. No login flag on this owner CLI.

## Tests and CI

```powershell
node --test concepts/agent-swarm/tests/*.test.mjs
node concepts/agent-swarm/build.mjs --verify
node concepts/agent-swarm/build.mjs --account --verify
node concepts/agent-swarm/build-official.mjs --verify
```

Strict official verify expects published assets; use `--verify --if-present` only for a checkout without an official snapshot. Regenerate affected files before running tests that compare checked-in bytes. LF rules in `concepts/agent-swarm/.gitattributes` support deterministic cross-platform text exports.

Tests: scene/calendar cover malformed/empty/duplicate/bursty/stale inputs, UTC dates, bounded jobs and escaping; account checks the historical fixture and real links; collector mocks REST; official-calendar mocks GraphQL and verifies dates, bands, privacy and GIF timing; bloom/stories cover semantics and choreography; exports checks deterministic files, GIF pixel decode and README links; compare/preview/showcase/server cover gallery behaviour and allowlisted paths. Current test suites do not replace live visual checks.

[Agent Swarm validation](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/workflows/agent-swarm.yml) runs four combinations (Node 20/22 on Ubuntu/Windows), tests and demo/account/official byte verification. Trigger: master push, relevant PR paths (including both workflows) or manual dispatch; superseded migration-branch push trigger removed. Root-only docs paths are not currently included; inspect actual runs. Check exact head, all jobs and relevant steps before merge. Generated outputs are reviewed, committed and verified; never hand-edit them. A bot publication push may not initiate independent push CI, so verify the publication job itself and run independent offline validation when needed.

## Official refresh

[Official Signal Bloom refresh](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/workflows/official-calendar-refresh.yml) runs daily at **02:27 UTC / 07:57 IST** and supports manual dispatch on master. Canonical repo/master only. A master push changing the refresh workflow itself also runs it to validate transport changes; no PR live collection or publication. Offline CI covers workflow changes.

1. Read-only collect job uses Node 22 and repository-scoped token; validates the complete authorised calendar with `--collect --snapshot-only`.
2. Transfer just the validated JSON as bounded base64 job output (250,000 characters maximum, comfortably below the platform limit). No uploaded artefact, cache or raw API response. Do not print the handoff.
3. Separate master-only contents-write publish job receives the output via environment, checks size, decodes into runner temporary storage, validates and renders locally, then independently byte-verifies all seven files before staging the exact allowlist. Push without force; unchanged output is reported explicitly. Concurrent master changes can reject the push without damaging existing assets.
4. Verify both jobs and inspect master plus dated JSON and six media files. Blocked collect/skip publish is not success. GitHub may delay cron; verify freshness. Rollback is through reviewed Git revisions; no artefact required. Both jobs remain serialised per ref.

Owner variable: `ALLOW_PUBLIC_PROFILE_AGGREGATES=true` in [Actions repository variables](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/settings/variables/actions) permits profile-visible anonymous restricted totals. Default unset/false refuses them, exit code 3 becomes a warning and ready=false; contradictory/missing visibility is an error. No PAT required. The current owner opted in before first verified publication. Do not change this consent without permission. Removing the variable prevents subsequent restricted publications, but does not remove previous public files or Git history. Discuss any removal explicitly with owner.

For local collection, use `build-official.mjs --collect --out DIR` with narrowly scoped `GITHUB_TOKEN` in environment, never committed. The collector rejects certain broad OAuth scopes from response headers; this is a guard, not proof of arbitrary token permissions. Use the repository-scoped workflow for publication. Do not supply a broadly authorised private-account token. To verify without network use `--verify --out DIR`.

## Historical v1 refresh

`node concepts/agent-swarm/refresh-account.mjs --dry-run` collects without writing. Optional `GITHUB_TOKEN` improves REST limits; `--user LOGIN --output FILE` for other accounts (explicit output required). Existing collector uses public search and owner-public default-branch commit pages, fails on incomplete search or pagination cap and writes via temporary rename. No scheduled v1 refresh. Historical fixture-specific tests, provenance JSON and documentation may require intentional review/update if replacing the fixed snapshot; prefer a separate output. Do not overwrite historical data to repair the official calendar.

## Troubleshooting

| Symptom | Action |
| --- | --- |
| `Outdated output` / missing files | Identify affected source/ref; regenerate appropriate build with existing input, inspect diff and rerun verify. Do not skip bytes checks. |
| GraphQL HTTP/rate-limit failure | Inspect collect logs (no token disclosure). Bounded retries cover transient failures; correct permissions/rate limits and rerun. No partial publication. |
| Restricted visibility / publish skipped | Check summary and explicit consent; never bypass guard. If visibility missing/contradictory, inspect response schema without logging sensitive data. |
| Missing dates/invalid totals | Inspect query windows and UTC boundary handling; fail closed, do not fill missing days with zeros. |
| Publish push rejected | Check new master commits, avoid force push; rerun from latest master after resolving conflict. |
| Preview 403/404 or official disabled | Check loopback URL, allowlist, built files and metadata. Official mode requires valid local calendar JSON. Demo source intentionally disables official. |
| Old README artwork | Check correct branch/path and latest publication; browser/GitHub cache can lag. Verify links and actual proxy playback rather than repeatedly collecting. |

## Acceptance and maintenance

Confirm mobile/desktop readability, both themes, stills, 14-second playback, date truth and high tiers; compare GitHub-rendered README to local preview. Record evidence and known limitations. No profile installation, stable tag/release or public website is part of the refresh. Before a release or reusable Action, obtain owner approval and add integration tests and consumer guidance. Keep state/decision docs current and preserve historical context.

## Actions housekeeping

Routine CI and refresh use zero persistent artefacts and no Actions caches. Prefer logs/summaries; if a real need arises use 1-day routine artefacts, 7-day diagnostics or deployment artefacts, longer only with documented justification. Inspect current runs, artefacts and caches, preserve required checks and referenced evidence, and measure deletion by API readback. No paid capacity or new credentials. The 20 December 2026 inventory found 17 runs and a single 521,217-byte one-day refresh artefact (ID 17355912465, due 21 December 08:21 UTC); it was no longer needed for publication. The connection lacks delete/cache/settings operations, so actual reclamation and repository-wide retention settings were not verified. Do not treat automatic expiry as measured deletion. The one-time regeneration workflow was removed from master in PR #2; its historical run is evidence of asset regeneration and is retained. Its old branch must not be reused. See [Actions](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions) and repository Settings for authorised manual housekeeping. Do not delete Git-tracked media, current check evidence or recovery history.
