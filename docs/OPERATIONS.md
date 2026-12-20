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

Custom v1 rendering: `node concepts/agent-swarm/build.mjs --input path/to/snapshot.json --out path/to/output --no-showcase`. Use a separate output directory to avoid overwriting tracked demo data. `--account` selects owner snapshot and account output; `--verify` compares existing bytes without writes. Official CLI supports `--out DIR`, `--collect`, `--verify`, `--verify --if-present`; collect and verify are mutually exclusive. No login flag on this owner CLI.

## Tests and CI

```powershell
node --test concepts/agent-swarm/tests/*.test.mjs
node concepts/agent-swarm/build.mjs --verify
node concepts/agent-swarm/build.mjs --account --verify
node concepts/agent-swarm/build-official.mjs --verify
```

Strict official verify expects published assets; use `--verify --if-present` only for a checkout without an official snapshot. Regenerate affected files before running tests that compare checked-in bytes. LF rules in `concepts/agent-swarm/.gitattributes` support deterministic cross-platform text exports.

Tests: scene/calendar cover malformed/empty/duplicate/bursty/stale inputs, UTC dates, bounded jobs and escaping; account checks the historical fixture and real links; collector mocks REST; official-calendar mocks GraphQL and verifies dates, bands, privacy and GIF timing; bloom/stories cover semantics and choreography; exports checks deterministic files, GIF pixel decode and README links; compare/preview/showcase/server cover gallery behaviour and allowlisted paths. Current test suites do not replace live visual checks.

[Agent Swarm validation](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/workflows/agent-swarm.yml) runs four combinations (Node 20/22 on Ubuntu/Windows), tests and demo/account/official byte verification. Trigger: master push, legacy migration branch push, relevant PR paths or manual dispatch. Root-only docs paths are not currently included; inspect actual runs. Check exact head, all jobs and relevant steps before merge. Generated outputs are reviewed, committed and verified; never hand-edit them. A bot publication push may not initiate independent push CI, so verify the publication job itself and run independent offline validation when needed.

## Official refresh

[Official Signal Bloom refresh](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/workflows/official-calendar-refresh.yml) runs daily at **02:27 UTC / 07:57 IST** and supports manual dispatch on master. Canonical repo only. Current PR live-smoke condition is restricted to same-repo `feat/official-calendar-refresh` (historical integration branch); other PRs still use offline CI. Do not assume every future PR exercises live GraphQL.

1. Collect job has read-only permissions, Node 22, repository-scoped `github.token`. It reads GraphQL daily aggregates into runner temporary storage.
2. Validate and render, then byte-verify seven files. Upload only the generated directory as a one-day artefact if ready.
3. Publish job runs only on canonical master outside pull requests and when collection is ready; contents-write permission. Check out triggering SHA, download artefact, reverify, copy explicit allowlist to `exports/official/`, commit only changed files and push without force. Concurrent master changes can reject the push rather than overwrite new work.
4. Verify collect **and** publish jobs, then inspect current master and dated calendar JSON. Compare snapshot coverage/totals and all six media files. A green blocked collection with skipped publish is not success. GitHub can delay cron; freshness is determined by metadata, not the configured time.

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
