# stackgen-project

## Release documentation pipeline

The pipeline reads the adjacent `tw-release-week` fixture without modifying it. Defaults are the
`release/2026.45` to `release/2026.46` range in `config/pipeline.json`.

```powershell
node pipeline/run.mjs
node pipeline/validate.mjs
```

`run.mjs` creates an evidence packet, per-PR triage, analysis, and templated draft pages in
`output/2026.46/raw/`. To request model drafts, set `OPENAI_API_KEY` and run
`node pipeline/ai-draft.mjs`; the API response is saved separately before parsed model drafts are
written. This optional command uses the OpenAI Responses API. It is not run as part of local checks.

The current PR-417 webhook timeout conflict is marked Unclear. Public docs retain the existing
30-second text until Engineering confirms intent, existing-subscription behavior, and deployment.
Anything in `output/2026.46/reviewed/` is an editorial candidate until a person reviews it; AI output
is not represented as human-reviewed.
