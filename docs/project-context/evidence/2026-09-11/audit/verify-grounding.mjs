import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

// Run only the inspected, pure fact-parsing functions from the downloaded Worker.
// This sandbox has no tools, network, database, filesystem or provider credentials.
const source = JSON.parse(fs.readFileSync(new URL('./evidence/deployed-core-sections.json', import.meta.url), 'utf8'));
const facts = source.sections.find(s => s.path === 'src/lib/facts.ts').code;
const sandbox = { __name: value => value };
vm.createContext(sandbox);
vm.runInContext(facts, sandbox, { timeout: 1000 });
const task = { run_id: 'offline-test', task_id: 'offline-test', agent_key: 'helper-a' };
const inventedCitation = sandbox.parseFacts(JSON.stringify({subject:'test', claim:'Unverified claim', source_url:'https://example.invalid/never-fetched'}), task);
assert.equal(inventedCitation[0].grounding, 'tool');
const disagreement = sandbox.summarize([
  { subject:'test', claim:'The light is on', source_url:'https://example.invalid/a', agent_key:'helper-a' },
  { subject:'test', claim:'The light is off', source_url:'https://example.invalid/b', agent_key:'helper-b' },
]);
assert.equal(disagreement[0].confidence, 'confirmed');
console.log(JSON.stringify({
  source:'Downloaded deployed Worker fact functions',
  tests:[
    {case:'Citation never fetched', actual:inventedCitation[0].grounding, defectReproduced:true},
    {case:'Two contradictory claims about the same subject', actual:disagreement[0].confidence, defectReproduced:true},
  ],
  networkCalls:0, databaseWrites:0,
}, null, 2));
