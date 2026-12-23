# Project state and roadmap

This is a **dated evidence register, not a substitute for inspecting the live repository**. Baseline inspected 20 December 2026: `master` at `5fe04205efa864f593b1b4bf8a26ddc91ea4dee0` (official refresh commit); PR #4 subsequently merged at `0cdced1272db7c01d4a458c4a14f8527d62742cf`; [post-merge validation](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/runs/50606565615) passed all four environments. Recheck branches, PRs, workflow attempts, publication SHA, calendar JSON and assets before using any status below. See [agent preflight](../AGENTS.md).

## Scope and acceptance

Canonical public repository: [GitHub-Agent-Swarm](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm); default branch `master`, MIT. Activity Studio is a historical concept hub. Deliver a beautiful, compact, credible GitHub README animation with dark/light, still alternatives, source-truthful dates, deterministic exports, offline testing and no paid dependencies. No actual AI execution, activity generation or private repository collection.

## Evidence at baseline

| Capability | Classification and evidence |
| --- | --- |
| Standalone migration | Implemented/verified. PR #1 merged; all 83 original exports byte-identical at extraction. |
| Signal Bloom, 7 intensity tiers, clean footer | Implemented/verified in code and regenerated files. PR #2 merged; [post-merge CI](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/runs/48370584505) passed. |
| Official GraphQL daily totals | Implemented/verified. PR #3 merged; [four-platform CI](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/runs/50600764693) passed. |
| First official collection and publication | Implemented/verified. [Manual run 50601315810](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/runs/50601315810): both jobs succeeded, seven files published at baseline SHA. |
| Daily automatic refresh | Configured, not yet verified by a scheduled run at this baseline. Cron 02:27 UTC, manual dispatch supported. |
| README official showcase | Implemented/verified in master source: PR #4 merged with the official GIF. The README now selects the animated SVG or a still by theme and motion preference; GitHub-proxied playback of the SVGs remains unverified. |
| Local preview | Implemented; official metric selectable after local metadata loads. Existing default is historical events, not official. No live API calls in browser. |
| Historical v1 collector and exports | Implemented; snapshot fixed on 18 November 2026. Manual REST refresh exists, not scheduled. Account tests and docs are historical-snapshot-specific. |
| Forge, Relay | Supported alternatives; original geometric/robots are historical but still tested. |
| Real GitHub README playback, mobile readability, accessibility review | Pending manual acceptance. CI proves deterministic files, not actual browser appearance. |
| Generic official collector CLI / reusable GitHub Action | Partial/planned. Collector function accepts a login; owner build CLI and publication workflow hard-code this repository/account. No action.yml or external consumer workflow. |
| Profile installation, stable release | Planned only with explicit owner approval; no profile change or release claimed. |

First official snapshot (not a live counter): 20 December 2026, 365 dates, 121 positive dates, 7,981 daily aggregate contributions, maximum 1,374 on one date, `public_profile_aggregate` visibility. Verify current numbers in [calendar.json](../concepts/agent-swarm/exports/official/calendar.json). The seven files comprise calendar JSON and two themes of GIF, animated SVG and still SVG.

## Priorities

1. **P0:** Confirm official README image playback and visual readability on desktop and mobile; check both themes, still alternatives and reduced motion. Capture evidence, not just metadata.
2. **P0:** Verify first scheduled run and publication, scope, freshness and failure behaviour; resolve concrete workflow failures. A successful workflow with skipped publish is not a refresh.
3. **P1:** Review preview default (currently historical events) and asynchronous metadata behaviour; prioritise official when available without overriding explicit user selection. Test fallback, source switches and reduced motion.
4. **P1:** Assess high-activity legibility: 100+ currently saturates the highest band (including 1,374). Retain approved tiers unless owner requests more; evaluate contrast/shape and layout before redesigning. Consider stronger automated official GIF pixel and browser coverage.
5. **P1:** Refresh hardening: verify storage-free master refresh, review action pinning/runtime warnings, avoid gratuitous asset churn, verify post-publication output independently. Existing CI has path filters and bot-token pushes do not ordinarily trigger new push workflows.
6. **P2:** Parameterised self-service official export and reusable GitHub Action with isolated output paths, permission and privacy model, example consumer, cross-platform validation. Do not expose private data by default.
7. **P3:** Stable release and optional profile installation after visual acceptance and explicit owner approval.

Historical event snapshot maintenance is lower priority than the live official mode. Do not rewrite source history or silently replace historical comparisons. See [operations](OPERATIONS.md) for runbook and [history](MIGRATION.md) for decisions.

Actions maintenance baseline, 20 December 2026: PR #5 merged with [post-merge CI](https://github.com/AdityaSreevatsaK/GitHub-Agent-Swarm/actions/runs/50606987531) green. Two current workflows, 17 historical runs, one 521,217-byte expiring refresh artefact. Storage-free handoff and trigger cleanup are the next reviewed workflow change; verify actual publication and storage readback before claiming operational success. Cache/settings inventory and direct deletion unavailable via current connection.
