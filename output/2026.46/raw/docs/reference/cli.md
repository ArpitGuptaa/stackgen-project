---
title: CLI reference
description: Commands and options for the tolvenra command-line interface.
read_time: 2 min read
product_version: "2026.46"
customFields:
  ai_index: true
  clusters: [cli, reference]
  audience: [platform-engineer, developer]
---

## tolvenra catalog diff

Preview the changes ConfigBridge would make for one catalog entry without writing to a workspace. Specify the required cluster and, optionally, one or more workspaces. The command waits for the dry run to finish.

```bash
tolvenra catalog diff payments-api --cluster staging-eu --workspace ws-payments
```

The command supports `--output table` or `--output json`. A diff is a dry-run sync and follows the cluster's one-running-sync limit. See [ConfigBridge Connector](../configbridge/overview.md).

## tolvenra sync status

Show a sync and its per-workspace results. Add `--watch` (or `-w`) to refresh progress until the sync finishes. Refreshes use `--interval <seconds>`, which defaults to `5`; the minimum is `1`. Watch mode cannot be combined with `--output json`.

```bash
tolvenra sync status syn_9q2w8e7r6t5y --watch --interval 5
```

The command returns a sync result in one request when you omit `--watch`. 
