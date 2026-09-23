import { ContainerProxy, getSandbox, Sandbox } from '@cloudflare/sandbox';
import { ALLOWED_HOSTS, handle, runFixedAction, runOperation, type Action, type AuthAction, type Outcome } from './core.js';
import { WorkflowEntrypoint, type WorkflowEvent, type WorkflowStep } from 'cloudflare:workers';
import { openAuth, sealAuth, type SealedAuth } from './auth-store.js';
import bridgeSource from '../runtime/bridge.mjs';
export { ContainerProxy };
interface Env {
  Sandbox: DurableObjectNamespace<HostedCodexSandbox>;
  RUNNER_ADMIN_TOKEN?: string;
  AUTH_ENCRYPTION_KEY?: string;
}
export class HostedCodexSandbox extends Sandbox<Env> {
  enableInternet = false;
  allowedHosts = [...ALLOWED_HOSTS];
  sleepAfter = '2m';
  private busy = false;

  async authPrototype(action: AuthAction): Promise<Outcome> {
    if (!['auth/start', 'auth/status', 'account/rate-limits'].includes(action)) return {status: 400, data: {error: 'unsupported_action'}};
    if (this.busy) return {status: 409, data: {error: 'runtime_busy'}};
    this.busy = true;
    try {
      let process = await this.getProcess('codex-auth-bridge');
      if (!process || (await process.getStatus()) !== 'running') {
        const saved = await this.ctx.storage.get<SealedAuth>('hosted-auth-v1');
        if (!saved && action !== 'auth/start') return {status: 409, data: {error: 'login_required'}};
        if (!this.env.AUTH_ENCRYPTION_KEY || !/^[a-f0-9]{64}$/.test(this.env.AUTH_ENCRYPTION_KEY)) throw Error('auth_storage_unconfigured');
        const check = await runFixedAction('checks', this);
        if (check.status !== 200 && (await runFixedAction('bootstrap', this)).status !== 200) throw Error('bootstrap_failed');
        const setup = await this.exec('umask 077; mkdir -p /opt/hosted-runtime /tmp/hosted-codex-home; chmod 700 /tmp/hosted-codex-home', {timeout: 5000});
        if (!setup.success) throw Error('private_home_failed');
        if (saved) {
          await this.writeFile('/tmp/hosted-codex-home/auth.json', await openAuth(saved, this.env.AUTH_ENCRYPTION_KEY));
          const mode = await this.exec('chmod 600 /tmp/hosted-codex-home/auth.json', {timeout: 5000});
          if (!mode.success) throw Error('private_file_failed');
        }
        await this.writeFile('/opt/hosted-runtime/bridge.mjs', bridgeSource);
        process = await this.startProcess('node /opt/hosted-runtime/bridge.mjs', {
          processId: 'codex-auth-bridge', autoCleanup: true,
        });
        await process.waitForPort(8789, {timeout: 30000});
      }
      const response = await this.containerFetch(`http://localhost:8789/${action}`, {
        method: action === 'auth/start' ? 'POST' : 'GET',
        signal: AbortSignal.timeout(25000),
      }, 8789);
      const data: unknown = await response.json();
      if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('invalid_bridge_response');
      const safe = data as Record<string, unknown>;
      if (response.ok && (safe.authenticated === true || action === 'account/rate-limits')) {
        const file = await this.readFile('/tmp/hosted-codex-home/auth.json', {encoding: 'utf-8'});
        await this.ctx.storage.put('hosted-auth-v1', await sealAuth(file.content, this.env.AUTH_ENCRYPTION_KEY));
        safe.persistence = 'encrypted_durable_object';
      }
      return {status: response.status, data: safe};
    } catch {return {status: 502, data: {error: 'auth_bridge_unavailable'}};}
    finally {this.busy = false;}
  }

  async runPrototype(action: Action): Promise<Outcome> {
    // Single DO id and admission guard prevent parallel installs/checks.
    if (this.busy) return {status: 409, data: {error: 'runtime_busy'}};
    this.busy = true;
    try { return await runFixedAction(action, this); }
    finally { this.busy = false; }
  }
}
export class RuntimeOperations extends WorkflowEntrypoint<Env, {action: string}> {
  async run(event: WorkflowEvent<{action: string}>, step: WorkflowStep): Promise<string> {
    // CLI invocation uses Cloudflare account authorization. No public trigger exists.
    return step.do('fixed-runtime-operation', {retries: {limit: 0, delay: '1 second'}, timeout: '3 minutes'}, async () =>
      JSON.stringify(await runOperation(event.payload, {
        auth: action => getSandbox(this.env.Sandbox, 'hosted-codex-runtime').authPrototype(action),
        run: action => getSandbox(this.env.Sandbox, 'hosted-codex-runtime').runPrototype(action),
      })));
  }
}
export default {
  fetch(request: Request, env: Env): Promise<Response> {
    // Lazy lookup: unauthenticated and deferred routes cannot start a sandbox.
    return handle(request, env.RUNNER_ADMIN_TOKEN, {
      auth: (action) => getSandbox(env.Sandbox, 'hosted-codex-runtime').authPrototype(action),
      run: (action) => getSandbox(env.Sandbox, 'hosted-codex-runtime').runPrototype(action),
    });
  },
};
