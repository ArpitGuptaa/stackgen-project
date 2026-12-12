---
title: API reference
description: Endpoints, authentication and errors for the Tolvenra REST API.
read_time: 2 min read
product_version: "2026.46"
customFields:
  ai_index: true
  clusters: [api, reference]
  audience: [platform-engineer, developer]
---

## Syncs

| Method | Path | Description |
|---|---|---|
| `GET` | `/syncs` | List recent syncs. Supports `cluster`, `status`, `limit`, and `cursor`. |
| `POST` | `/syncs` | Queue a sync. Returns `202` with the new sync. |
| `GET` | `/syncs/{syncId}` | Get a sync and per-workspace results. |

The `GET /syncs` response contains `items` and may contain `next_cursor`. Use the cursor to request another page.

A sync status can be `queued`, `running`, `succeeded`, `partially_failed`, or `failed`. `partially_failed` means at least one workspace succeeded and at least one failed. See [ConfigBridge Connector](../configbridge/overview.md) for status meanings.
