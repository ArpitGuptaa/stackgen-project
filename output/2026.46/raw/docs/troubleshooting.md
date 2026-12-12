---
title: Troubleshooting syncs
description: Understand partial sync failures and inspect per-workspace sync errors.
read_time: 2 min read
product_version: "2026.46"
customFields:
  ai_index: true
  clusters: [troubleshooting, configbridge]
  audience: [platform-engineer, developer]
---

## A sync is partially failed

“Partially failed” means at least one workspace succeeded and at least one workspace failed. Run `tolvenra sync status <sync-id>` to see workspace results. Failed workspaces appear first, and the `ERROR` column shows the error from the last retry.

Use `tolvenra sync status <sync-id> --watch` to monitor a running sync. See [ConfigBridge Connector](configbridge/overview.md) for status meanings.

## Webhook deliveries are missing

Check that your endpoint returns `2xx` within the configured timeout. The current repository contains conflicting default-timeout evidence; confirm your deployed setting with Engineering or Support. This draft intentionally does not state a new timeout.
