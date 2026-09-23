import { describe, it, expect, vi } from 'vitest';
import { prepareDecision, sha256, triageFailure, createJevClient, validateDecisionResponse, type DecisionPolicy, type DecisionRequest, type DecisionResponse, type CatalogItem } from '../src/lib/decisions';
import { TAXONOMY_VERSION } from '../src/lib/request';

const input = { contract_version: '1', project_id: 'agent-mesh', goal: 'Validate display data', tasks: [{
  agent_key: 'coder', role: 'code', brief: 'Reject nonnumeric usage counts', scope_in: 'Usage validation',
  scope_out: 'No accounts or deployment', output_contract: 'Fixed validation tests pass', required_tools: ['terminal'],
  taxonomy: { version: TAXONOMY_VERSION, status: 'unmapped', category_ids: [] as string[] },
}] };
const policy = (): DecisionPolicy => ({
  request: { projects: ['agent-mesh'], roles: ['code'] }, catalog: [], category_ids: ['0.0'], allowed_tools: ['terminal'], relevance_threshold: 0.8,
  routes: [{ id: 'gpt', provider: 'codex-cli', model: 'gpt-6-sol', effort: 'medium', roles: ['planner', 'code', 'review'], tools: ['terminal'], projects: ['agent-mesh'], available: true, description: 'Scoped coding' }],
});
function answer(q: DecisionRequest): DecisionResponse {
  return { model: 'jev-test', usage: { input_tokens: 20, output_tokens: 5 }, answers: Object.fromEntries(Object.entries(q.questions).map(([id, question]) => {
    if (question.type === 'noul') return [id, { type: 'noul', noul: 0.95 }];
    const choice = Object.keys(question.criteria).find(x => x !== 'none')!;
    return [id, { type: 'choice', choice, confidence: 1, probabilities: Object.fromEntries(Object.keys(question.criteria).map(k => [k, k === choice ? 1 : 0])) }];
  })) };
}
async function item(overrides: Partial<CatalogItem> = {}): Promise<CatalogItem> {
  return { id: 'entry', content: 'Validate unknown values.', description: 'Usage validation lesson', source: 'fixed-review', sha256: await sha256('Validate unknown values.'), kind: 'memory', status: 'approved', project_id: 'agent-mesh', required_tools: [], ...overrides };
}

describe('bounded decision preparation', () => {
  it('validates labels, batches all roles and returns approved context', async () => {
    const p = policy(); p.catalog = [await item(), await item({ id: 'skill', kind: 'skill' })];
    const decide = vi.fn(async q => answer(q));
    const r = await prepareDecision(input, p, decide);
    expect(decide).toHaveBeenCalledTimes(1);
    expect(r.request.tasks[0]!.taxonomy.category_ids).toEqual(['0.0']);
    expect(r.selections.memories).toHaveLength(1);
    expect(r.selections.skills).toHaveLength(1);
    expect(r.selections.routes.code.model).toBe('gpt-6-sol');
  });
  it('excludes held, pending, other-project and modified catalog entries before transmission', async () => {
    const p = policy(); p.catalog = await Promise.all([
      item({ id: 'held', status: 'held' }), item({ id: 'pending', status: 'pending' }),
      item({ id: 'other', project_id: 'other' }), item({ id: 'changed', content: 'Tampered instructions' }), item({ id: 'browser', kind: 'skill', required_tools: ['browser'] }),
    ]);
    const decide = vi.fn(async q => { expect(JSON.stringify(q.state)).not.toContain('Tampered'); return answer(q); });
    const r = await prepareDecision(input, p, decide);
    expect(r.selections.skills).toEqual([]); expect(r.selections.memories).toEqual([]);
    expect(Object.keys(r.evidence.request.questions)).toHaveLength(4);
  });
  it.each(['project', 'tool', 'route', 'category', 'scope'])('rejects invalid %s before spending', async bad => {
    const p = policy(); const request = structuredClone(input);
    if (bad === 'project') request.project_id = 'denied';
    if (bad === 'tool') p.allowed_tools = [];
    if (bad === 'route') p.routes[0]!.available = false;
    if (bad === 'category') p.category_ids = ['invented'];
    if (bad === 'scope') request.tasks[0]!.scope_in = '';
    const decide = vi.fn(async q => answer(q));
    await expect(prepareDecision(request, p, decide)).rejects.toThrow();
    expect(decide).not.toHaveBeenCalled();
  });
  it('preserves operator labels and explicitly retains unmapped', async () => {
    const req = structuredClone(input); req.tasks[0]!.taxonomy = { version: TAXONOMY_VERSION, status: 'labeled', category_ids: ['0.1'] };
    const r = await prepareDecision(req, policy(), async q => answer(q));
    expect(r.taxonomy_origin).toBe('operator'); expect(r.request.tasks[0]!.taxonomy.category_ids).toEqual(['0.1']);
    const unmapped = await prepareDecision(input, policy(), async q => {
      const a = answer(q); a.answers.category_0 = { type: 'noul', noul: 0.4 }; return a;
    });
    expect(unmapped.request.tasks[0]!.taxonomy.status).toBe('unmapped');
  });
  it('rejects no-fit routing without silently choosing a model', async () => {
    await expect(prepareDecision(input, policy(), async q => {
      const a = answer(q); a.answers.route_code = { type: 'choice', choice: 'none', confidence: 1, probabilities: { none: 1, gpt: 0 } }; return a;
    })).rejects.toThrow('operator decision');
  });
  it.each(['missing', 'nan', 'invented', 'sum', 'type'])('rejects malformed %s response', bad => {
    const q: DecisionRequest = { model: 'jev-latest', state: 'fixture', questions: { route: { type: 'choice', instructions: 'Choose', criteria: { one: 'First', two: 'Second' } } } };
    const a = answer(q);
    if (bad === 'missing') delete a.answers.route;
    else if (bad === 'type') a.answers.route = { type: 'noul', noul: 1 };
    else if (a.answers.route?.type === 'choice') {
      if (bad === 'nan') a.answers.route.probabilities.one = NaN;
      if (bad === 'invented') a.answers.route.choice = 'other';
      if (bad === 'sum') a.answers.route.probabilities.two = 1;
    }
    expect(() => validateDecisionResponse(a, q.questions)).toThrow();
  });
});

describe('decision transport and failure controls', () => {
  it('uses one fixed origin with no redirects and a timeout', async () => {
    const q: DecisionRequest = { model: 'jev-latest', state: 'fixture', questions: { x: { type: 'noul', instructions: 'Yes?' } } };
    const transport = vi.fn(async () => Response.json(answer(q)));
    const r = await createJevClient('test', transport)(q);
    expect(r.usage.input_tokens).toBe(20);
    expect(transport.mock.calls[0]).toMatchObject(['https://api.typesafe.ai/v1/systemone', { redirect: 'error' }]);
  });
  it('never includes HTTP response text or retries an auth failure', async () => {
    const transport = vi.fn(async () => new Response('secret-bearing error', { status: 401 }));
    await expect(createJevClient('test', transport)({ model: 'jev-latest', state: '', questions: {} })).rejects.toThrow('Jev HTTP 401');
    expect(transport).toHaveBeenCalledTimes(1);
  });
  it('bounds request and response bytes; missing usage stays unknown', async () => {
    const transport = vi.fn(async () => new Response('x'.repeat(128001)));
    const q: DecisionRequest = { model: 'jev-latest', state: '', questions: {} };
    await expect(createJevClient('test', transport)(q)).rejects.toThrow('Invalid decision response');
    transport.mockClear();
    await expect(createJevClient('test', transport)({ ...q, state: 'x'.repeat(33000) })).rejects.toThrow('request exceeds');
    expect(transport).not.toHaveBeenCalled();
    expect(validateDecisionResponse({ model: 'jev-test', answers: {} }, {}).usage.input_tokens).toBeNull();
  });
  it.each(['authorization', 'credential', 'budget', 'unknown'] as const)('never lets Jev override %s', async kind => {
    const decide = vi.fn(async q => answer(q));
    expect((await triageFailure({ kind, summary: 'blocked', attempt: 1, interrupted: false }, decide)).action).toBe('operator_required');
    expect(decide).not.toHaveBeenCalled();
  });
  it('redacts parse errors and persists failed attempts with unknown usage', async () => {
    const record = vi.fn(async () => {});
    const q: DecisionRequest = { model: 'jev-latest', state: '', questions: {} };
    await expect(createJevClient('test', async () => new Response('PRIVATE_SYNTHETIC_MARKER'), record)(q)).rejects.toThrow(/^Invalid decision response$/);
    expect(record).toHaveBeenCalledWith(expect.objectContaining({ outcome: 'invalid_response', usage: { input_tokens: null, output_tokens: null } }));
    expect(JSON.stringify(record.mock.calls)).not.toContain('PRIVATE');
  });
  it('records known usage even when downstream no-fit routing blocks', async () => {
    const record = vi.fn(async () => {});
    const client = createJevClient('test', async (_url, init) => {
      const q = JSON.parse(init!.body as string) as DecisionRequest;
      const a = answer(q); a.answers.route_code = { type: 'choice', choice: 'none', confidence: 1, probabilities: { none: 1, gpt: 0 } };
      return Response.json(a);
    }, record);
    await expect(prepareDecision(input, policy(), client)).rejects.toThrow('No code route');
    expect(record).toHaveBeenCalledWith(expect.objectContaining({ outcome: 'succeeded', usage: { input_tokens: 20, output_tokens: 5 } }));
  });
  it('keeps failure suggestions advisory and stops at two attempts', async () => {
    const decide = vi.fn(async q => answer(q));
    const f = { kind: 'test' as const, summary: 'Assertion failed', attempt: 1, interrupted: false };
    expect((await triageFailure(f, decide)).action).toBe('repair_reviewable');
    expect((await triageFailure({ ...f, attempt: 2 }, decide)).action).toBe('retry_limit');
    expect((await triageFailure({ ...f, interrupted: true }, decide)).action).toBe('inspect');
    expect(decide).toHaveBeenCalledTimes(1);
  });
});
