#!/usr/bin/env node
// Offline only. Trusted policy comes from the operator, never from a task brief.
import { readFileSync } from 'node:fs';
import { parseArgs } from 'node:util';
import { CONTRACT_VERSION, TAXONOMY_VERSION, parseRequestPolicy, validateRunRequest } from '../src/lib/request.ts';

const usage = `Prepare one scoped task as validated job JSON on stdout. No network or execution.
Usage: npm run --silent prepare:request -- \\
  --policy policy.json --project local-fixture --agent builder --role code \\
  --goal-file goal.txt --brief-file brief.txt \\
  --scope-in "Files and behavior to change" --scope-out "Excluded work" \\
  --acceptance-file acceptance.txt [--category 0.0] [--category 6.1]
Optional: --complexity TEXT --risk TEXT --uncertainty TEXT --required-tool TOOL
Without categories, taxonomy is explicitly unmapped. Tool names are descriptive.
Policy must be a trusted operator JSON file with projects[] and roles[].
Requires a Node runtime with native TypeScript support (verified on Node 26.8.1).
`;

function fail(message) {
  process.stderr.write(`Request preparation failed: ${message}\n`);
  process.exitCode = 1;
}

function main() {
  let values, tokens;
  try {
    ({ values, tokens } = parseArgs({ options: {
      help: { type: 'boolean' },
      ...Object.fromEntries(['policy', 'project', 'agent', 'role', 'goal-file', 'brief-file',
        'scope-in', 'scope-out', 'acceptance-file', 'complexity', 'risk', 'uncertainty']
        .map(key => [key, { type: 'string' }])),
      category: { type: 'string', multiple: true },
      'required-tool': { type: 'string', multiple: true },
    }, strict: true, allowPositionals: false, tokens: true }));
  } catch {
    return fail('Unknown option, positional argument or missing option value. Use --help.');
  }
  if (values.help) { process.stdout.write(usage); return; }
  for (const key of ['policy', 'project', 'agent', 'role', 'goal-file', 'brief-file',
    'scope-in', 'scope-out', 'acceptance-file']) {
    if (!values[key]?.trim()) return fail(`--${key} is required and must be nonblank.`);
  }
  // Repeating a scalar option can hide a conflicting project or scope decision.
  for (const key of ['policy', 'project', 'agent', 'role', 'goal-file', 'brief-file',
    'scope-in', 'scope-out', 'acceptance-file', 'complexity', 'risk', 'uncertainty']) {
    const occurrences = tokens.filter(token => token.kind === 'option' && token.name === key);
    if (occurrences.length > 1) return fail(`--${key} must be supplied only once.`);
  }
  let policyText, goal, brief, acceptance;
  try {
    policyText = readFileSync(values.policy, 'utf8');
    goal = readFileSync(values['goal-file'], 'utf8');
    brief = readFileSync(values['brief-file'], 'utf8');
    acceptance = readFileSync(values['acceptance-file'], 'utf8');
  } catch {
    return fail('Cannot read a required input file. Check the supplied file paths.');
  }
  const policy = parseRequestPolicy(policyText);
  if (!policy.ok) return fail('Trusted policy must contain projects[] and roles[] allowlists.');
  const ids = values.category ?? [];
  const task = {
    agent_key: values.agent, role: values.role, brief,
    scope_in: values['scope-in'], scope_out: values['scope-out'], output_contract: acceptance,
    taxonomy: { version: TAXONOMY_VERSION, status: ids.length ? 'labeled' : 'unmapped', category_ids: ids },
  };
  for (const key of ['complexity', 'risk', 'uncertainty']) {
    if (values[key] !== undefined) task[key] = values[key];
  }
  if (values['required-tool'] !== undefined) task.required_tools = values['required-tool'];
  const result = validateRunRequest({ contract_version: CONTRACT_VERSION,
    project_id: values.project, goal, tasks: [task] }, policy.value);
  if (!result.ok) return fail(result.error);
  process.stdout.write(`${JSON.stringify(result.value, null, 2)}\n`);
}
main();
