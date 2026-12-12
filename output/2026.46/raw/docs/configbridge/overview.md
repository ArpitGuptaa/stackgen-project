---
title: ConfigBridge Connector
description: Run ConfigBridge syncs, preview catalog changes and check per-workspace results.
read_time: 2 min read
product_version: "2026.46"
customFields:
  ai_index: true
  clusters: [configbridge, sync]
  audience: [platform-engineer, developer]
---

## Preview one catalog entry

Run `tolvenra catalog diff` to preview changes for one catalog entry. The command starts a dry-run sync and polls until the plan finishes. A running sync on the same cluster can prevent another sync from starting. See the [CLI reference](../reference/cli.md).

## Follow sync progress

Run `tolvenra sync status <sync-id> --watch` to refresh per-workspace progress until the sync finishes. The refresh interval defaults to `5` seconds and cannot be less than `1` second.

The `partially_failed` status means at least one workspace succeeded and at least one failed. The CLI displays “Partially failed” and puts failed workspaces first. A sync where every workspace fails has status `failed`.

`tolvenra sync run` returns after the sync is queued. Use `sync status --watch` to follow it. 
