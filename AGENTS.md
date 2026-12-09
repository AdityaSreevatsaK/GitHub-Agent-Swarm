# Agent and contributor instructions

## Mission

Maintain GitHub Agent Swarm as the independent canonical implementation of Signal Bloom, with Forge and Relay as alternative modes. The older prototypes are historical comparisons. This repository does not operate AI agents or mutate GitHub activity.

Read README.md, concepts/agent-swarm/README.md, docs/DATA_CONTRACT.md, docs/MIGRATION.md and the relevant source, tests and workflows before editing. Check current branch, open PRs and CI before starting. Use isolated branches and reviewable PRs; do not merge without owner authorisation. Never modify the owner profile, alter Studio branch relationships or publish releases without explicit approval.

## Data and security

- Public source-backed activity only. Do not invent events or equate observed events with official contribution totals.
- Keep real and synthetic inputs separate and label them clearly. Treat user/repository names and links as untrusted; preserve escaping, validation, deduplication and source provenance.
- No secrets in files, generated assets or logs. Optional read-only tokens are for the collector only. Offline builds/tests must need neither network access nor credentials.
- Keep the local server loopback-only and preserve its path allowlist and symlink protection.
- Preserve deterministic output, dark/light and motion-free alternatives, accessible text, mobile legibility and the approved animation design unless a change is explicitly requested.

## Validation

From the repository root, use Node.js 20 or 22:
```sh
node --test concepts/agent-swarm/tests/*.test.mjs
node concepts/agent-swarm/build.mjs --verify
node concepts/agent-swarm/build.mjs --account --verify
```
When renderer or input changes, regenerate both demo and account exports, verify bytes and review the images. Confirm CI on Windows and Ubuntu for the exact commit. Do not claim live README playback, refresh or deployment without evidence. Keep README, data contract and technical documentation current.
