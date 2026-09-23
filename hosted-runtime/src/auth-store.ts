// Only freshly authenticated hosted Codex credentials enter this encrypted store.
// No credential export route exists. The key remains a Worker secret.
const aad = new TextEncoder().encode('agent-factory-hosted-auth:v1');
export interface SealedAuth { version: 1; iv: number[]; ciphertext: number[] }
async function keyFromHex(secret: string | undefined) {
  if (!secret || !/^[a-f0-9]{64}$/.test(secret)) throw Error('auth_storage_unconfigured');
  const bytes = Uint8Array.from(secret.match(/../g)!, x => parseInt(x, 16));
  return crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['encrypt', 'decrypt']);
}
export function validateAuth(text: string): string {
  if (text.length > 32768) throw Error('invalid_hosted_auth');
  let value; try { value = JSON.parse(text); } catch { throw Error('invalid_hosted_auth'); }
  if (!value || typeof value !== 'object' || !value.tokens ||
      typeof value.tokens.access_token !== 'string' || typeof value.tokens.refresh_token !== 'string' ||
      !value.tokens.access_token || !value.tokens.refresh_token) throw Error('invalid_hosted_auth');
  return text;
}
export async function sealAuth(text: string, secret: string | undefined): Promise<SealedAuth> {
  const key = await keyFromHex(secret);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const ciphertext = await crypto.subtle.encrypt({name: 'AES-GCM', iv, additionalData: aad}, key,
    new TextEncoder().encode(validateAuth(text)));
  return {version: 1, iv: [...iv], ciphertext: [...new Uint8Array(ciphertext)]};
}
export async function openAuth(value: SealedAuth, secret: string | undefined): Promise<string> {
  try {
    if (value.version !== 1 || value.iv.length !== 12 || value.ciphertext.length > 33000 ||
        ![...value.iv, ...value.ciphertext].every(x => Number.isInteger(x) && x >= 0 && x <= 255)) throw Error();
    const plain = await crypto.subtle.decrypt({name: 'AES-GCM', iv: new Uint8Array(value.iv), additionalData: aad},
      await keyFromHex(secret), new Uint8Array(value.ciphertext));
    return validateAuth(new TextDecoder().decode(plain));
  } catch { throw Error('hosted_auth_unavailable'); }
}
