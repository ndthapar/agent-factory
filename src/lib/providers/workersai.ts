import { EMPTY_USAGE, num } from './types';
import type { ChatMessage, ProviderResult } from './types';

interface AiBinding {
  run(model: string, input: Record<string, unknown>): Promise<unknown>;
}

/** Workers AI goes through the binding, not fetch, so it needs no key and no
 *  gateway rewrite; billing is on the account either way. */
export async function callWorkersAI(
  ai: AiBinding,
  model: string,
  messages: ChatMessage[],
  maxTokens = 2048,
): Promise<ProviderResult> {
  const out = (await ai.run(model, {
    messages: messages.map((m) => ({ role: m.role, content: m.content })),
    max_tokens: maxTokens,
  })) as Record<string, unknown>;

  const u = (out.usage ?? {}) as Record<string, unknown>;
  return {
    text: typeof out.response === 'string' ? out.response : JSON.stringify(out.response ?? ''),
    usage: {
      ...EMPTY_USAGE,
      input_tokens: num(u.prompt_tokens),
      output_tokens: num(u.completion_tokens),
    },
  };
}
