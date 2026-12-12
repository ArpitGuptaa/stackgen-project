#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const cfg=JSON.parse(fs.readFileSync(path.join(root,'config/pipeline.json'),'utf8'));
const out=path.resolve(root,cfg.output);
const key=process.env.OPENAI_API_KEY;
if(!key){console.error('Set OPENAI_API_KEY to request model-generated drafts. No network request was made.');process.exit(2);}
const evidence=fs.readFileSync(path.join(out,'evidence.json'),'utf8');
const prompt=fs.readFileSync(path.join(root,'prompts/release-docs.md'),'utf8');
const response=await fetch('https://api.openai.com/v1/responses',{
 method:'POST',headers:{Authorization:`Bearer ${key}`,'Content-Type':'application/json'},
 body:JSON.stringify({model:process.env.OPENAI_MODEL||cfg.model,instructions:prompt,input:`Use this evidence JSON. Return JSON with keys docs (object of relative path to complete Markdown page), customerReleaseNotes (complete page), internalSummary, triage, and engineeringQuestions. Never claim human review.\n\n${evidence}`,text:{format:{type:'json_object'}}})
});
const raw=await response.text();
fs.mkdirSync(out,{recursive:true});
fs.writeFileSync(path.join(out,'openai-response.raw.json'),raw+'\n');
if(!response.ok) throw new Error(`Responses API returned ${response.status}; raw response saved for inspection.`);
const envelope=JSON.parse(raw);
const text=envelope.output?.flatMap(x=>x.content??[]).find(x=>x.type==='output_text')?.text;
if(!text) throw new Error('Model response has no output_text; raw response preserved.');
const drafts=JSON.parse(text);
fs.writeFileSync(path.join(out,'openai-drafts.json'),JSON.stringify(drafts,null,2)+'\n');
const pages={...(drafts.docs??{}),'docs/release-notes/2026.46.md':drafts.customerReleaseNotes,'internal-summary.md':drafts.internalSummary,'triage.md':drafts.triage,'engineering-questions.md':drafts.engineeringQuestions};
for(const [rel,body] of Object.entries(pages)){if(typeof body!=='string')continue;const dest=path.resolve(out,rel);if(!dest.startsWith(out+path.sep))throw new Error(`Unsafe model output path: ${rel}`);fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,body.endsWith('\n')?body:body+'\n');}
console.log(`Saved raw API response and ${Object.keys(drafts.docs??{}).length} model draft pages under ${out}. Human review remains pending.`);
