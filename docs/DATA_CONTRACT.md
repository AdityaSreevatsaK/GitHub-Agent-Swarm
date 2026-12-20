# Data contracts

Two independent source contracts; never convert official daily counts into invented individual events or repository associations.

## v1 observed events

Example synthetic input (see [fixture](../shared/fixtures/demo-activity.json)):

```json
{
  "schema_version": "1",
  "source": "demo",
  "generated_at": "2026-11-16T00:00:00Z",
  "user": {"login": "sample-dev", "url": "https://github.com/sample-dev"},
  "repositories": [
    {"full_name": "sample-dev/aurora", "name": "aurora", "url": "https://github.com/sample-dev/aurora", "language": "Python", "stars": 0}
  ],
  "activity": [
    {"id": "demo-1", "kind": "commit", "repo_full_name": "sample-dev/aurora", "occurred_at": "2026-11-01T10:00:00Z", "url": "https://github.com/sample-dev/aurora/commit/example", "count": 1}
  ]
}
```

- `source`: demo or github; demo labelled visibly. UTC timestamps validated; full repository names unique after deduplication; repeated display names allowed. Repository metadata optional except full_name.
- Event IDs deduplicated; kind is commit, pr_opened, pr_merged, issue_opened or release. Repo references must exist. Count is a bounded positive integer (source units), not necessarily commits. Calendar intensity counts distinct events, commits-only counts distinct commit records. Normaliser caps 3,000 repos and 100,000 input events. User/repo labels and links are untrusted; renderers escape text, story inspector validates canonical HTTPS links from raw input.
- Sunday-start 53-week UTC grid; exclude future and out-of-window events before assigning jobs. Blank cells mean no matching observation, not proof of inactivity. Repository/job limits affect choreography, not total event coverage.
- Historical account snapshot: [JSON](../concepts/agent-swarm/data/adityasreevatsak-public.json), [provenance](../concepts/agent-swarm/data/PROVENANCE.json). 18 November 2026: 859 observed events, 82 dates, 31 activity-represented repos, 42 metadata entries; 327 PR openings, 259 merges, 114 issues, 159 authored commits (17 commit dates). Historical commit fetch capped at 40 per repository. Newer manual REST collector paginates within its bounds; external commits, older/missed events and other contribution types can be missing. A merge event is not automatically an extra official contribution. No private repository access.

## v2 official calendar

See [published calendar](../concepts/agent-swarm/exports/official/calendar.json) and validator `official-calendar.mjs`.

| Field | Contract |
| --- | --- |
| schema_version | `2-official-calendar` |
| source | `github_contribution_calendar` |
| user | Valid GitHub login and matching canonical profile URL |
| as_of, fetched_at | ISO date and collection timestamp |
| visibility | `public_only` or explicit `public_profile_aggregate` |
| window | from/to dates, Sunday-start 53-week visible range to as_of |
| calendar_days | Ordered complete days: date, contribution_count, contribution_level |
| displayed_contributions | Sum of daily counts over the exact displayed window |

GraphQL `contributionsCollection.contributionCalendar` is queried in two non-overlapping windows (each under one year) to cover 365–371 days. Padding outside requested window is ignored; duplicates, missing days, weekday mismatch, invalid dates or counts, unknown/contradictory levels, wrong user and invalid totals fail closed. Counts are nonnegative safe integers bounded at 1,000,000; allowed levels NONE and FIRST/SECOND/THIRD/FOURTH_QUARTILE, with NONE iff zero. Persisted validation recomputes total and verifies date coverage; renderer uses absolute bands, not GitHub quartiles. No repository events or breakdown are inferred. Future grid padding is not measured zero activity.

Visibility: repository-scoped token, no private repo detail fields. Require internally consistent restrictedContributionsCount and hasAnyRestrictedContributions. Zero/false permits public_only. Positive/true requires explicit owner opt-in for anonymous profile-visible aggregates; otherwise refuse publication. Never assume totals equal what a privileged token or different viewer sees. Unknown/contradictory visibility fails closed even with opt-in. Do not store restricted count fields, private names, credentials or raw API responses. Persist only approved aggregate contract. See [operations](OPERATIONS.md).

Synthetic data is never substituted for genuine official data. Schema changes require migration, backwards compatibility decisions, tests and corresponding documentation. Shared Studio input history is not a dependency of this standalone renderer.
