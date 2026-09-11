import type { Agent } from 'agents';

/** Hand-written rather than generated: CI must typecheck without a Cloudflare
 *  login, and `wrangler types` needs one. Keep in sync with wrangler.jsonc. */
export interface Env {
  CONTROL_DB: D1Database;
  ARTIFACTS: R2Bucket;
  BROWSER: { quickAction(action: string, options: Record<string, unknown>): Promise<Response> };
  AI: { run(model: string, input: Record<string, unknown>): Promise<unknown> };
  TOKEN_METRICS: AnalyticsEngineDataset;
  AGENT: DurableObjectNamespace<Agent<Env, unknown>>;
  CONTROLLER: Workflow;

  AI_GATEWAY_BASE: string;
  REPORT_EMAIL: string;

  // Trusted local project and role allowlists; /run fails closed when absent.
  REQUEST_POLICY_JSON?: string;

  // Secrets. FACTORY_ADMIN_TOKEN and ANTHROPIC_API_KEY are required for a
  // run to succeed; the rest gate their own routes off when absent.
  FACTORY_ADMIN_TOKEN?: string;
  ANTHROPIC_API_KEY?: string;
  OPENAI_API_KEY?: string;
  GOOGLE_API_KEY?: string;
  GITHUB_TOKEN?: string;
  RESEND_API_KEY?: string;
}
