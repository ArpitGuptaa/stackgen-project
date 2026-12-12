# Design note: release documentation pipeline

## How it works and where people approve

The pipeline accepts a base and target Git ref. It gathers the commit range, changed paths, PR packets,
tickets, source diffs, product schemas and current documentation. It creates a per-PR evidence record,
then classifies behavior using explicit rules for revert chains, tests, dependencies, internal API
operations and default-off flags. Ambiguous evidence becomes **Unclear**. The model prompt requires
path citations and prohibits using Slack as implementation proof. A separate Responses API adapter
can save a model response before extracting the draft. Local deterministic drafts remain available
without a model credential.

The existing frontmatter validator is retained. Additional checks cover draft schema, relative links,
CLI options, public API fields, internal-operation exclusion and banned style words. A docs owner
reviews evidence and wording, Engineering answers unresolved questions, and a release owner approves
one combined docs change and the two summaries. The system does not publish or merge automatically.

## Cadence and quality measures

Run a lightweight triage after merges for quick detection, then generate customer docs at weekly
release cut. A release boundary avoids publishing reverted work or features still behind flags. Track
the proportion of merged customer-facing changes documented, source-to-doc discrepancies found in
review, validation failures, corrections after publication, and unresolved questions carried between
releases. Sample task completion and support contacts for affected areas to catch quality regressions.

## Failure modes and limits

PR text may overstate what shipped; refs or generated help may be stale; feature flags may have
organization-specific state; a revert may be missed; OpenAPI may describe a contract before rollout;
and model output may invent behavior or produce valid prose with invalid details. Evidence links,
mechanical comparison, explicit uncertainty, human approval and a single reviewable diff limit those
failures. The current local checks are deliberately modest and require reviewer judgment for runtime
rollout or stored subscription behavior.

Do not automate final publication, policy decisions, rollout claims, interpretation of undocumented
behavior, or answers to Engineering questions. Never turn Slack speculation into a customer promise.
