import { q, run as sqlRun } from './lib/sql';
import { buildReadout } from './lib/readout';
import { logEvent } from './lib/events';
import { forwardToAgent, parseAgentPath } from './lib/agentHealth';
import { reviewUI, visionKeyMissing } from './lib/review';
import type { Env } from './types/env';

export { ControllerWorkflow } from './workflows/controller';
export { FactoryAgent } from './agents/FactoryAgent';

export const VERSION = '0.1.0';

interface TaskSpec {
  agent_key: string;
  role: string;
  brief: string;
  scope_in?: string | null;
  scope_out?: string | null;
  output_contract?: string | null;
  call_budget?: number | null;
}

/** Constant-time-ish compare so the admin token cannot be probed byte by byte. */
function tokenOk(header: string | null, secret: string | undefined): boolean {
  if (!secret) return false;
  const given = (header ?? '').replace(/^Bearer\s+/i, '');
  if (given.length !== secret.length) return false;
  let diff = 0;
  for (let i = 0; i < given.length; i++) diff |= given.charCodeAt(i) ^ secret.charCodeAt(i);
  return diff === 0;
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    try {
      if (request.method === 'GET' && url.pathname === '/health') {
        const rows = await q<{ n: number }>(
          env.CONTROL_DB,
          "SELECT COUNT(*) AS n FROM sqlite_master WHERE type='table'",
        );
        return Response.json({ ok: true, version: VERSION, tables: rows[0]?.n ?? 0 });
      }

      if (request.method === 'GET' && url.pathname === '/runs') {
        const runs = await q(
          env.CONTROL_DB,
          `SELECT r.run_id, r.project_id, r.goal, r.status, r.ended_at,
                  SUM(CASE WHEN t.status='pending' THEN 1 ELSE 0 END) AS pending,
                  SUM(CASE WHEN t.status='leased'  THEN 1 ELSE 0 END) AS leased,
                  SUM(CASE WHEN t.status='done'    THEN 1 ELSE 0 END) AS done,
                  SUM(CASE WHEN t.status='failed'  THEN 1 ELSE 0 END) AS failed
             FROM runs r LEFT JOIN tasks t ON t.run_id = r.run_id
            GROUP BY r.run_id
            ORDER BY r.rowid DESC
            LIMIT 20`,
        );
        return Response.json({ runs });
      }

      // GET is public (state is not sensitive); POST mutates counters, so it
      // carries the same bearer check as /run.
      const agentPath = parseAgentPath(url.pathname);
      if (agentPath) {
        if (
          request.method !== 'GET' &&
          !tokenOk(request.headers.get('authorization'), env.FACTORY_ADMIN_TOKEN)
        ) {
          return new Response('unauthorized', { status: 401 });
        }
        return forwardToAgent(env, agentPath, request);
      }

      if (request.method === 'GET' && url.pathname === '/readout') {
        return Response.json(await buildReadout(env.CONTROL_DB));
      }

      if (request.method === 'POST' && url.pathname === '/run') {
        if (!tokenOk(request.headers.get('authorization'), env.FACTORY_ADMIN_TOKEN)) {
          return new Response('unauthorized', { status: 401 });
        }

        const body = (await request.json()) as {
          project_id?: string;
          goal?: string;
          tasks?: TaskSpec[];
        };
        if (!body.project_id || !body.goal || !Array.isArray(body.tasks) || !body.tasks.length) {
          return Response.json({ error: 'project_id, goal and a non-empty tasks[] are required' }, { status: 400 });
        }

        const runId = crypto.randomUUID();
        await sqlRun(
          env.CONTROL_DB,
          `INSERT INTO runs (run_id, project_id, goal, controller, status, started_at)
           VALUES (?,?,?,?, 'open', datetime('now'))`,
          [runId, body.project_id, body.goal, 'api'],
        );

        for (const t of body.tasks) {
          await sqlRun(
            env.CONTROL_DB,
            `INSERT INTO tasks
               (task_id, run_id, agent_key, role, brief, scope_in, scope_out,
                output_contract, call_budget, status, attempts)
             VALUES (?,?,?,?,?,?,?,?,?, 'pending', 0)`,
            [
              crypto.randomUUID(), runId, t.agent_key, t.role, t.brief,
              t.scope_in ?? null, t.scope_out ?? null,
              t.output_contract ?? null, t.call_budget ?? null,
            ],
          );
        }

        const instance = await env.CONTROLLER.create({ params: { run_id: runId } });
        return Response.json({ run_id: runId, workflow_instance: instance.id, tasks: body.tasks.length });
      }

      if (request.method === 'POST' && url.pathname === '/review') {
        if (!tokenOk(request.headers.get('authorization'), env.FACTORY_ADMIN_TOKEN)) {
          return new Response('unauthorized', { status: 401 });
        }
        const body = (await request.json()) as {
          url?: string;
          run_id?: string;
          task_id?: string;
        };
        if (!body.url || !body.run_id || !body.task_id) {
          return Response.json({ error: 'url, run_id and task_id are required' }, { status: 400 });
        }

        // Fail before spending a screenshot and two R2 writes on a call that
        // cannot reach a model anyway.
        const missing = await visionKeyMissing(env);
        if (missing) return Response.json({ error: missing }, { status: 503 });

        return Response.json(await reviewUI(env, body.url, body.run_id, body.task_id));
      }

      return new Response('not found', { status: 404 });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      return Response.json({ error: message }, { status: 500 });
    }
  },

  /** Cheap guard: only spin up a Workflow instance when there is actually
   *  pending work, so an idle factory costs one D1 read every 15 minutes. */
  async scheduled(_event: ScheduledController, env: Env, ctx: ExecutionContext): Promise<void> {
    ctx.waitUntil(
      (async () => {
        const rows = await q<{ n: number }>(
          env.CONTROL_DB,
          `SELECT COUNT(*) AS n FROM tasks t JOIN runs r ON r.run_id = t.run_id
            WHERE t.status='pending' AND r.status='open'`,
        );
        if ((rows[0]?.n ?? 0) === 0) return;
        try {
          await env.CONTROLLER.create({ params: {} });
        } catch (err) {
          await logEvent(env.CONTROL_DB, null, 'cron_start_failed', String(err));
        }
      })(),
    );
  },
};

