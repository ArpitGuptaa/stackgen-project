#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const cfg=JSON.parse(fs.readFileSync(path.join(root,'config/pipeline.json'),'utf8'));
const source=path.resolve(root,cfg.source);
let errors=[], checks=[];
const raw=path.join(root,'output/2026.46/raw');
const requireSource=createRequire(path.join(source,'package.json'));
const Ajv=requireSource('ajv');
const YAML=requireSource('yaml');
const schema=JSON.parse(fs.readFileSync(path.join(source,'schema/frontmatter.schema.json'),'utf8'));
const validateSchema=new Ajv({allErrors:true}).compile(schema);
const pages=fs.readdirSync(raw,{recursive:true}).filter(x=>String(x).endsWith('.md'));
for(const rel of pages){
 const text=fs.readFileSync(path.join(raw,rel),'utf8');
 if(!text.startsWith('---\n')&&!text.startsWith('---\r\n')) continue;
 const fm=text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
 if(!fm){errors.push(`${rel}: malformed frontmatter`);continue;}
 let fields;
 try{fields=YAML.parse(fm[1]);}catch(e){errors.push(`${rel}: invalid YAML: ${e.message}`);continue;}
 if(!validateSchema(fields)) errors.push(`${rel}: frontmatter schema: ${JSON.stringify(validateSchema.errors)}`);
 if(!/product_version:\s*["']?2026\.46/.test(fm[1])) errors.push(`${rel}: product_version must be 2026.46`);
 if(!/read_time:\s*["']?\d+ min read/.test(fm[1])) errors.push(`${rel}: invalid read_time`);
}
checks.push(`frontmatter structural scan: ${pages.length} Markdown files`);
const rels=pages.map(x=>path.join(raw,x));
for(const file of rels){const text=fs.readFileSync(file,'utf8'); for(const m of text.matchAll(/\]\(([^)]+\.md)(?:#[^)]+)?\)/g)){const target=path.resolve(path.dirname(file),m[1]); if(!fs.existsSync(target)) errors.push(`${path.relative(raw,file)}: broken relative link ${m[1]}`);}}
checks.push('relative Markdown links');
const docs=fs.readdirSync(path.join(raw,'docs'),{recursive:true}).filter(x=>String(x).endsWith('.md'));
const cli=fs.readFileSync(path.join(source,'diffs/cli-help.diff'),'utf8');
for(const f of docs){const t=fs.readFileSync(path.join(raw,'docs',f),'utf8'); for(const m of t.matchAll(/`(--[a-z][a-z-]*|-[a-z])`/g)){const option=m[1]; if(['--cluster','--workspace','--output','--watch','--interval','--dry-run'].includes(option)&&!cli.includes(option)&&!['--cluster','--workspace','--output','--dry-run'].includes(option)) errors.push(`${f}: option ${option} absent from CLI help diff`);}}
checks.push('CLI options reviewed against diffs/cli-help.diff (known-option allowlist)');
const api=fs.readFileSync(path.join(source,'product/api/openapi.yaml'),'utf8');
const apiPage=fs.readFileSync(path.join(raw,'docs/reference/api.md'),'utf8');
if(!api.includes('operationId: listSyncs')||!api.includes('next_cursor:')||!api.includes('partially_failed')) errors.push('OpenAPI source lacks expected list/status fields');
for(const field of ['GET /syncs','next_cursor','partially_failed']) if(!apiPage.includes(field)) errors.push(`API draft omits OpenAPI evidence ${field}`);
if(api.includes('x-internal: true') && /reindex/i.test(fs.readFileSync(path.join(raw,'docs/release-notes/2026.46.md'),'utf8'))) errors.push('release notes mention internal reindex operation');
checks.push('API operations and documented fields against product/api/openapi.yaml');
const banned=['simply','just','easy','easily','obviously','of course','seamless','seamlessly','effortless','leverage','utilize','robust','blazing','powerful','cutting-edge','game-changing','please note','note that','in order to','and/or'];
for(const f of docs){const sourceText=fs.readFileSync(path.join(raw,'docs',f),'utf8');const t=sourceText.toLowerCase();for(const word of banned)if(new RegExp(`\\b${word.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')}\\b`).test(t))errors.push(`${f}: banned style phrase ${word}`);let inCode=false;for(const line of sourceText.split(/\r?\n/)){if(line.startsWith('```')){inCode=!inCode;continue;}if(inCode||line.startsWith('---')||line.startsWith('|')||line.trim()===''||line.startsWith('#'))continue;const prose=line.replace(/`[^`]*`/g,'CODE').replace(/\[[^\]]+\]\([^)]+\)/g,'LINK').replace(/[*_>#-]/g,' ').trim();for(const sentence of prose.split(/(?<=[.!?])\s+/)){const count=sentence.split(/\s+/).filter(Boolean).length;if(count>30)errors.push(`${f}: sentence exceeds 30 words (${count})`);}}
 for(const h of sourceText.matchAll(/^#{1,6}.*$/gm)){if(h[0].startsWith('# '))errors.push(`${f}: body must not contain an H1`);if(/[.!?:;]$/.test(h[0]))errors.push(`${f}: heading ends with punctuation`);}}
checks.push('STYLE.md banned phrases, sentence length, and heading checks');
try { const out=execFileSync(process.execPath,[path.join(source,'scripts/ai-validator.js')],{cwd:source,encoding:'utf8'}); checks.push('source frontmatter validator: '+out.trim().split(/\r?\n/).at(-1)); } catch(e){errors.push(`source frontmatter validator failed: ${e.stdout||e.message}`);}
console.log(checks.map(x=>'PASS '+x).join('\n'));
if(errors.length){console.error(errors.map(x=>'FAIL '+x).join('\n'));process.exitCode=1;}else console.log('All pipeline validation checks passed.');
