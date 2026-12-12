# Internal release summary — 2026.46

Release 2026.46; 10 merged PRs; 4 with confirmed customer-facing impact.

- #412 feat(cli): add `tolvenra catalog diff` command #412 — customer-facing
- #413 feat(ui): "Run AI Sync" label for ConfigBridge button #413 — flagged off
- #414 feat(api): list syncs endpoint #414 — customer-facing
- #415 feat(cli): `sync run` waits for completion by default #415 — reverted
- #416 fix(sync): report "Partially failed" when some workspaces fail #416 — customer-facing
- #417 chore: cleanup config loader #417 — needs decision
- #418 test: contract tests for sync status #418 — internal only
- #419 Revert "feat(cli): `sync run` waits for completion by default" #419 — reverted
- #420 feat(cli): `tolvenra sync status --watch` #420 — customer-facing
- #421 build(deps): bump commander from 12.0.0 to 12.1.0 in /product/cli #421 — internal only

## Risks and rollout notes

- #417 changes the webhook timeout default in source from 30 to 10 seconds; intention, effect on existing subscriptions, and deployment are unconfirmed.
- #413's UI label remains behind an off-by-default flag.
- #415's wait-by-default behavior was reverted in #419 after CI jobs timed out.
- #414 also adds an internal reindex endpoint; it is excluded from public docs.

## Open questions

See [Engineering questions](engineering-questions.md). Runtime/config Engineering must confirm #417; Product/Engineering must confirm the Console monitoring claim; Engineering must clarify customer access to detailed sync logs; the API owner should confirm rollout guidance for #416.
