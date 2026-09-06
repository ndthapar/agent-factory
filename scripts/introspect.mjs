#!/usr/bin/env node
/**
 * Reads the live agentcontrolplane1 schema and diffs it against REQUIRED_COLUMNS
 * in src/types/control-plane.ts. Read-only: it never emits DDL.
 *
 * Exit 0 = the row contract matches reality. Exit 1 = drift; fix the types
 * before trusting any INSERT.
 */
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';

const DB = 'agentcontrolplane1';

function wrangler(args) {
  return execFileSync('npx', ['wrangler', ...args], {
    encoding: 'utf8',
    maxBuffer: 32 * 1024 * 1024,
  });
}

function requiredColumns() {
  const src = readFileSync(new URL('../src/types/control-plane.ts', import.meta.url), 'utf8');
  const block = src.slice(src.indexOf('REQUIRED_COLUMNS'));
  const out = {};
  for (const m of block.matchAll(/^\s{2}(\w+):\s*\[([\s\S]*?)\],$/gm)) {
    out[m[1]] = [...m[2].matchAll(/'([^']+)'/g)].map((c) => c[1]);
  }
  return out;
}

const raw = wrangler([
  'd1', 'execute', DB, '--remote', '--json',
  '--command', "SELECT name, sql FROM sqlite_master WHERE type='table' ORDER BY name",
]);

const payload = JSON.parse(raw.slice(raw.indexOf('[')));
const tables = payload[0]?.results ?? [];
console.log(`${DB}: ${tables.length} tables\n`);

const live = new Map();
for (const t of tables) {
  const cols = [...(t.sql ?? '').matchAll(/^\s*[`"[]?(\w+)[`"\]]?\s+/gm)].map((m) => m[1]);
  live.set(t.name, new Set(cols));
}

let drift = 0;
for (const [table, cols] of Object.entries(requiredColumns())) {
  if (!live.has(table)) {
    console.error(`MISSING TABLE  ${table}`);
    drift++;
    continue;
  }
  for (const col of cols) {
    if (!live.get(table).has(col)) {
      console.error(`MISSING COLUMN ${table}.${col}`);
      drift++;
    }
  }
}

writeFileSync(
  new URL('../schema.snapshot.sql', import.meta.url),
  tables.map((t) => `-- ${t.name}\n${t.sql};`).join('\n\n') + '\n',
);
console.log('\nwrote schema.snapshot.sql');

if (drift) {
  console.error(`\n${drift} schema mismatch(es). Fix src/types/control-plane.ts before inserting.`);
  process.exit(1);
}
console.log('row contract matches the live schema.');
