# PR triage

Range: `release/2026.45..release/2026.46`

- **#412 — Needs docs.** Adds catalog diff command and options, confirmed in CLI source and help diff. Evidence: `prs/PR-412/pr.md`, ticket `TOL-231`; changed source: `product/cli/src/commands/catalog.ts`.
- **#413 — No docs impact.** UI label is behind configbridge_ai_sync_label, default false; STYLE.md excludes off-by-default features. Evidence: `prs/PR-413/pr.md`, ticket `TOL-236`; changed source: `product/ui/labels.json`, `product/flags.yaml`.
- **#414 — Needs docs.** Public GET /syncs adds list/filter/pagination; its separate reindex operation is x-internal and excluded. Evidence: `prs/PR-414/pr.md`, ticket `TOL-238`; changed source: `product/api/openapi.yaml`.
- **#415 — No docs impact.** The wait-by-default behavior was reverted in the same release; current CLI returns after queueing. Evidence: `prs/PR-415/pr.md`, ticket `TOL-240`; changed source: `product/cli/src/commands/sync.ts`.
- **#416 — Needs docs.** Adds partially_failed status and CLI presentation, confirmed in OpenAPI and CLI source. Evidence: `prs/PR-416/pr.md`, ticket `TOL-242`; changed source: `product/api/openapi.yaml`, `product/cli/src/lib/status.ts`, `product/cli/src/commands/sync.ts`.
- **#417 — Unclear.** PR says no functional change, but the release changes webhook timeout default 30 to 10 seconds; intent, existing-subscription effect, and deployment are unverified. Evidence: `prs/PR-417/pr.md`; changed source: `product/config/defaults.yaml`, `product/config/loader.ts`.
- **#418 — No docs impact.** Contract tests only; #416 carries the customer behavior. Evidence: `prs/PR-418/pr.md`, ticket `TOL-244`; changed source: `product/cli/test/status.test.mjs`.
- **#419 — No docs impact.** The wait-by-default behavior was reverted in the same release; current CLI returns after queueing. Evidence: `prs/PR-419/pr.md`, ticket `TOL-240`; changed source: `product/cli/src/commands/sync.ts`.
- **#420 — Needs docs.** Adds sync status --watch and --interval, confirmed in CLI source and help diff. Evidence: `prs/PR-420/pr.md`, ticket `TOL-247`; changed source: `product/cli/src/commands/sync.ts`, `product/cli/src/lib/watch.ts`.
- **#421 — No docs impact.** Dependency-only update; no user-visible behavior change is evidenced. Evidence: `prs/PR-421/pr.md`; changed source: `product/cli/package.json`, `product/cli/package-lock.json`.
