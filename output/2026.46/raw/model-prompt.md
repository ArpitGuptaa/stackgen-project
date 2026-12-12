# Release documentation prompt

Use only the attached evidence packet. Treat source implementation, schemas, release diffs, and tests as implementation evidence; PR descriptions as claims to verify; tickets as intent/status; Slack as context, never proof of shipped behavior. Cite repository paths for every material statement. Classify each PR as Needs docs, No docs impact, or Unclear. Explicitly account for reverts, tests, dependencies, flags off by default, and internal API operations. Do not resolve missing or contradictory evidence by guessing. Draft only current, customer-visible behavior. Follow STYLE.md exactly. Return the evidence-backed triage, proposed documentation patch, customer notes, internal Sales and Support summary, and named engineering questions.


## Evidence packet location

See `evidence.json`; raw AI drafting must use this packet and preserve citations.
