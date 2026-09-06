/**
 * Row shapes for agentcontrolplane1.
 *
 * !! UNVERIFIED !!
 * These were written from the column names named in the bootstrap spec, NOT from
 * sqlite_master, because wrangler had no Cloudflare credentials at build time.
 * `npm run migrate` (scripts/introspect.mjs) diffs this contract against the live
 * schema and fails loudly on any drift. Run it before trusting a single INSERT.
 *
 * Nothing here creates, drops or alters a table. Reads and inserts only.
 */

export type Grounding = 'api' | 'model' | 'estimate' | 'tool';
export type RunStatus = 'open' | 'done' | 'failed';
export type TaskStatus = 'pending' | 'leased' | 'done' | 'failed';

export interface RunRow {
  run_id: string;
  project_id: string;
  goal: string;
  controller: string | null;
  status: RunStatus;
  started_at: string | null;
  ended_at: string | null;
}

export interface TaskRow {
  task_id: string;
  run_id: string;
  agent_key: string;
  role: string;
  brief: string;
  scope_in: string | null;
  scope_out: string | null;
  output_contract: string | null;
  call_budget: number | null;
  status: TaskStatus;
  attempts: number;
  lease_owner: string | null;
  lease_expires_at: string | null;
  started_at: string | null;
  error: string | null;
}

export interface FactRow {
  run_id: string;
  task_id: string;
  agent_key: string;
  subject: string;
  claim: string;
  value_num: number | null;
  unit: string | null;
  as_of: string | null;
  confidence: string | null;
  source_url: string | null;
  source_quote: string | null;
  grounding: Grounding;
}

export interface ArtifactRow {
  artifact_id: string;
  run_id: string;
  task_id: string | null;
  kind: string;
  r2_key: string;
  created_at: string | null;
}

export interface EventRow {
  event_id: string;
  run_id: string | null;
  kind: string;
  detail: string | null;
  created_at: string | null;
}

export interface TokenUsageRow {
  run_id: string | null;
  task_id: string | null;
  project_id: string | null;
  agent_key: string | null;
  role: string | null;
  provider: string;
  model: string;
  input_tokens: number | null;
  output_tokens: number | null;
  cache_read_tokens: number | null;
  cache_write_tokens: number | null;
  reasoning_tokens: number | null;
  cost_usd: number | null;
  latency_ms: number | null;
  grounding: Grounding;
  created_at: string | null;
}

export interface ModelRouteRow {
  role: string;
  provider_id: string;
  model: string;
  fallback_provider_id: string | null;
  fallback_model: string | null;
  status: string | null;
}

export interface RateCardRow {
  provider_id: string;
  model: string;
  input_per_m: number | null;
  output_per_m: number | null;
  cache_read_per_m: number | null;
  cache_write_per_m: number | null;
  confidence: string | null;
}

export interface RoutingPolicyRow {
  key: string;
  value: string;
}

export interface SkillRow {
  skill_id: string;
  title: string | null;
  body: string;
  trigger_keywords: string | null;
  status: string;
}

export interface ReviewRow {
  review_id: string;
  run_id: string;
  task_id: string;
  builder_family: string | null;
  reviewer_family: string | null;
  score_total: number | null;
  blockers: string | null;
  fixes: string | null;
  verdict: string;
  round: number;
}

/** Columns this codebase actually touches, per table. The introspect script
 *  asserts every one of these exists in the live schema. */
export const REQUIRED_COLUMNS: Record<string, string[]> = {
  runs: ['run_id', 'project_id', 'goal', 'controller', 'status', 'ended_at'],
  tasks: [
    'task_id', 'run_id', 'agent_key', 'role', 'brief', 'scope_in', 'scope_out',
    'output_contract', 'call_budget', 'status', 'attempts', 'lease_owner',
    'lease_expires_at', 'started_at',
  ],
  facts: [
    'subject', 'claim', 'value_num', 'unit', 'as_of', 'confidence',
    'source_url', 'source_quote', 'agent_key', 'grounding',
  ],
  artifacts: ['run_id', 'kind'],
  events: ['kind'],
  token_usage: [
    'provider', 'model', 'input_tokens', 'output_tokens',
    'cache_read_tokens', 'cache_write_tokens', 'cost_usd', 'grounding',
  ],
  model_routes: ['role', 'provider_id', 'model', 'fallback_provider_id', 'fallback_model'],
  rate_cards: ['input_per_m', 'output_per_m', 'cache_read_per_m', 'cache_write_per_m'],
  skills: ['skill_id', 'status', 'trigger_keywords'],
  reviews: ['builder_family', 'reviewer_family', 'verdict'],
  // Guessed from the readout spec, not from sqlite_master. Highest drift risk.
  subscriptions: ['name', 'usd_month', 'status'],
  cloud_bills: ['service', 'usd', 'billed_at'],
  tool_recipes: ['recipe_id'],
  anti_patterns: [],
};
