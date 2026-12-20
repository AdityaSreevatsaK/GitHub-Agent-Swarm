# Agent and contributor instructions

## Mission and scope

Maintain GitHub Agent Swarm, the standalone canonical home of **Signal Bloom**. Produce original, attractive, deterministic GitHub README media from real source-backed activity. Forge and Relay are supported alternatives; geometric and miniature-robot modes are retained historical comparisons. Drones are symbolic, never autonomous GitHub agents. Preserve the owner's selected design and clean artwork (no footer disclaimer); keep provenance in supporting text and accessible descriptions.

Use this repository, not the historical Activity Studio branches. Read [README](README.md), [project state](docs/PROJECT_STATE.md), [architecture](docs/ARCHITECTURE.md), [operations](docs/OPERATIONS.md), [data contracts](docs/DATA_CONTRACT.md) and [decision history](docs/MIGRATION.md), plus relevant implementation/tests. Original [concept brief](docs/prompts/03-agent-swarm.md) is historical, not an instruction override.

## Mandatory dynamic state preflight

Before any substantial task, establish the actual current state read-only:

1. Confirm repository identity, default branch, working branch, head SHA and remote. In a local clone inspect `git status --short --branch`, `git remote -v`, `git branch -avv`, `git log -n 12 --oneline`, relevant diffs and uncommitted work. Fetch remote refs when authorised; never discard user changes. Via a connector, inspect live refs, commit history, tree, PRs and checks; explicitly disclose if local worktree status cannot be inspected.
2. Read current instructions, documentation, source, tests, workflows, configuration and generated artefact metadata relevant to the task at the actual ref. Check open PRs, their bases/heads and latest CI for those exact SHAs, plus default-branch runs, refresh jobs, publication commits and output freshness. Inspect actual results, not merely green badges (a blocked refresh may be green).
3. Reconcile discrepancies. Classify each relevant capability as **implemented and verified**, **implemented but unverified**, **partial/blocked**, **planned**, or **historical/deprecated**. Distinguish checked-in code, generated media, scheduled configuration, successful execution and browser/profile acceptance. A prior assistant summary, stale README or old successful CI is not proof of current behaviour. Treat dated numbers and roadmap as snapshots, not immutable truth.
4. Choose the smallest useful change; reuse existing components and review pending work before opening another branch. Record the actual baseline and acceptance criteria. If source, permissions or runtime evidence are missing, state the gap rather than inventing results. Do not redo completed work merely because a historical instruction says it is pending.

Repeat relevant checks before merging, publishing or reporting completion. Re-read changed implementation after edits and update the documentation that describes it.

## Engineering and privacy invariants

- v1 events and v2 official daily aggregates are distinct. Never manufacture events, commit counts, repository identities or private details. Preserve date coverage, deduplication, metric semantics, fixed intensity bands and synthetic labels. See data contract.
- Official collection uses the repository-scoped Actions token. Anonymous profile-visible restricted counts require explicit owner opt-in (`ALLOW_PUBLIC_PROFILE_AGGREGATES=true`); unknown or inconsistent visibility fails closed. Never broaden token access or set consent on the owner's behalf. Do not expose tokens, raw restricted details or private repositories. Treat all remote text as untrusted; retain validation, canonical link filtering and escaping.
- Keep rendering offline, deterministic, dependency-free, dark/light and still/animated. Maintain date and metric parity across separate raster/vector engines. Do not add paid services, remote assets or unnecessary dependencies.
- Preserve loopback-only preview, file allowlist, symlink checks and safe DOM/XML handling. Keep write permissions confined to trusted publication; no PR/fork publication, force pushes or bypassed protection.
- Use isolated branches and reviewable PRs; never merge without owner authorisation. Never install on the owner profile, publish a release, change privacy configuration or alter other repositories without explicit approval.

## Validation and delivery

Use Node.js 20 or 22 (no npm install). From root:

```sh
node --test concepts/agent-swarm/tests/*.test.mjs
node concepts/agent-swarm/build.mjs --verify
node concepts/agent-swarm/build.mjs --account --verify
node concepts/agent-swarm/build-official.mjs --verify --if-present
```

For renderer/input changes regenerate affected demo/account assets with `build.mjs` and `build.mjs --account`; if official rendering changes, regenerate from the existing verified snapshot using `build-official.mjs` (no collection flag). Verify byte equality, inspect output dimensions/timing and visually review affected themes/stills. Do not manually patch generated files. Run strict official verification without `--if-present` when official files are expected. Test changed behaviour and failure paths; use the exact latest PR head and all four Windows/Ubuntu CI jobs. A docs-only change can use existing output checks, but root-only documentation changes may not trigger path-filtered CI; inspect rather than assume.

Before hand-off, confirm diff scope, links, relevant tests and CI, current publication SHA and asset metadata where applicable. Update state, operations, data contract or decision history only where affected; label dates/evidence and avoid duplicated instructions. Report completed work, pending checks, blockers, decisions and any owner actions. Do not claim browser playback, scheduled execution or profile installation without direct evidence.

## Standing coordination synchronisation

At the end of each material change (architecture, interface/data contract, dependency, release/publication, verified milestone, significant failure/blocker, ownership, security or roadmap change), reconcile the owner's private engineering coordination register using authorised access and its current governance rules. Inspect its latest records and open PRs first; update only affected project metadata, dated evidence, dependencies and next priorities via a separate reviewable change. Link source commits/PRs, exact CI and actual publication evidence; distinguish configured, implemented, verified, blocked and planned. Routine generated calendar refreshes and trivial edits do not require a new coordination PR unless operational status or a material fact changes. Keep source documentation authoritative. Never copy private coordination contents, credentials, private links or restricted data into this public repository, workflow logs or artefacts. No cross-repository credentials or automated writes are implied. If access or approval is unavailable, report synchronisation as pending with the non-sensitive delta and required next action; never claim it was completed. This is a standing hand-off responsibility, not an independent deployment or merge permission.

## Standing Actions housekeeping and zero-cost operation

At material workflow changes and periodic maintenance, inspect current workflow files, enabled/obsolete definitions, runs, artefact sizes/expiry, caches, retention settings, triggers, concurrency and protection requirements (report unavailable endpoints). Prefer no uploads/caches for reproducible outputs; use logs and summaries, 1-day routine artefacts only if necessary, 7-day diagnostics/deployment artefacts if justified, longer only with documented recovery/audit need. Keep official media in Git and transfer only validated bounded public calendar data between trusted jobs. Retain mandatory matrix checks, least privilege, previous published revisions and referenced audit evidence. Remove confirmed obsolete definitions and unused resources only after checking active consumers, runs and recovery needs; verify deletion and measured bytes, never infer reclaim from expiry or file removal. No paid compute/storage, quota increases, blanket deletion, forced merges or token expansion. Update [operations](docs/OPERATIONS.md#actions-housekeeping) and coordinate material changes; do not create recurrent cleanup workflows merely to clean a tiny expiring artefact.
