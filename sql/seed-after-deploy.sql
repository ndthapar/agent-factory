-- Run AFTER `npm run migrate` confirms these column names exist.
-- The bootstrap could not verify them: wrangler had no credentials, so the
-- tool_recipes / anti_patterns column lists here are inferred, not introspected.
--
--   npx wrangler d1 execute agentcontrolplane1 --remote --file sql/seed-after-deploy.sql

INSERT INTO tool_recipes (recipe_id, title, body)
VALUES (
  'factory-post-run',
  'Start an agent-factory run',
  'POST https://agent-factory.<subdomain>.workers.dev/run
Authorization: Bearer $FACTORY_ADMIN_TOKEN
Content-Type: application/json

{"project_id":"agent-mesh","goal":"why this run exists",
 "tasks":[{"agent_key":"researcher","role":"cheap-extract",
   "brief":"what to do, stated last in the prompt",
   "scope_in":"allowed sources","scope_out":"forbidden sources",
   "output_contract":"JSON array of {subject,claim,value_num,unit,as_of,source_url,source_quote}",
   "call_budget":1}]}

Returns {run_id, workflow_instance, tasks}. A task whose output parses as JSON
with a source_url is stored with grounding=''tool''; unsourced output becomes
grounding=''model''. role must match a model_routes.role or the task fails.'
);

-- Anti-patterns actually hit while building this, in order.
INSERT INTO anti_patterns (name, body) VALUES
('wrangler-run-from-home',
 'Running any wrangler command from ~ makes it walk into ~/.Trash and fail with a
  permission error that looks like an auth problem. Always cd into the project first.'),
('cloudflare-workers-import-in-vitest',
 'Importing cloudflare:workers (WorkflowEntrypoint) makes a module unloadable in
  plain vitest -- the suite fails to collect, not to assert. Keep pure logic in
  its own module (lib/facts.ts, lib/events.ts) and let the Workflow class import
  it, so the logic stays testable without workerd.'),
('cloudflare-agents-wrong-package',
 'npm i @cloudflare/agents installs a dead 0.0.16 placeholder. The real Agents SDK
  is the unscoped package `agents` (0.22.x).'),
('npm11-optional-peer-lockfile',
 'npm 11 installs vite 5.4''s optional lightningcss peer without recording it, so
  `npm install` yields a lockfile `npm ci` rejects. It reproduces locally, so
  always run `rm -rf node_modules && npm ci` before trusting a CI-green lockfile.'),
('gh-run-watch-exit-status-lies',
 '`gh run watch --exit-status` returned 0 for a run whose conclusion was failure.
  Confirm with `gh run list --json conclusion`, never with the watcher exit code.'),
('sqlite-compound-select-group-by',
 'In a UNION ALL compound select, a GROUP BY binds to its own branch and ORDER BY
  binds to the whole statement. Wrap each grouped branch in a subquery or the
  readout silently groups the wrong rows.'),
('branch-protection-needs-pro',
 'Branch protection and rulesets are 403 on private repos for free accounts.
  Enable it by making the repo public or upgrading; CI still runs either way.');
