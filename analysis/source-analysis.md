# Source analysis

## Assignment scope and evidence rules

The assignment in `tw-release-week/README.md` requires PR triage, a single reviewable doc change, public and internal release notes, validation, open questions, separate raw and edited commits, a design note, and an AI log. `tw-release-week/STYLE.md` excludes off-by-default features and internal API operations from public docs. Source code, OpenAPI, CLI help diffs, and tests are implementation evidence. PR descriptions and tickets establish context or intent. Slack is not proof of implementation.

## Repository map

- PR packets: `prs/PR-412/pr.md` through `prs/PR-421/pr.md`.
- Tickets: `tickets.csv`; #417 and #421 have no linked ticket.
- CLI / API / configuration / flags: `product/cli/src/commands/`, `product/api/openapi.yaml`, `product/config/defaults.yaml`, `product/flags.yaml`.
- Release evidence: `diffs/cli-help.diff`, `diffs/openapi.diff`, and Git range `release/2026.45..release/2026.46`.
- Existing pages: `docs/docs/reference/cli.md`, `docs/docs/reference/api.md`, `docs/docs/configbridge/overview.md`, `docs/docs/troubleshooting.md`, `docs/docs/configbridge/webhooks.md`; public release notes stop at `docs/docs/release-notes/2026.45.md`.
- Context only: `slack/thread-1.md` and `slack/thread-2.md`.

## Confirmed documentation work

PR #412 adds catalog diff; #414 adds the public sync-list operation; #416 adds partial-failure status; and #420 adds CLI watch. Their source evidence is recorded in the individual PR analyses. Likely pages are CLI/API references, ConfigBridge overview, troubleshooting, and a new 2026.46 changelog. #414's reindex operation has `x-internal: true` and stays private. #413 is behind a false-by-default flag. #415 was reverted by #419. #418 is test-only; #421 is dependency-only.

## PR-417 uncertainty

The release diff changes the webhook timeout default from 30 to 10 seconds in both `product/config/defaults.yaml` and the fallback in `product/config/loader.ts`. This conflicts with `prs/PR-417/pr.md` (“No functional change intended”). The two public docs still say 30 seconds. No migration, deployed runtime evidence, or config/webhook test settles intent, existing-subscription behavior, or deployment. Do not update public docs until Engineering answers the questions in `output/2026.46/raw/engineering-questions.md`.

## Ticket and Slack caveats

TOL-240 maps to both #415 and #419. Unlinked backlog tickets TOL-233, TOL-239, TOL-249, and TOL-251 are not shipped evidence. Slack thread 1 claims Console progress monitoring, but TOL-233 is backlog and the release diff has no Console implementation. Slack thread 2 asks about logs but does not establish a customer log feature.
