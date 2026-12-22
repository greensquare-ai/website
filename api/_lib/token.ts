/**
 * Signed links for the sign-up. A token carries the address, the list and what the link may
 * do, so nothing about a person is stored until they confirm. It is encrypted as well as
 * signed (AES-256-GCM under SIGNUP_SECRET), because a link ends up in logs and browser
 * history and must not show an email address there.
 */
import { createCipheriv, createDecipheriv, createHash, createHmac } from 'node:crypto';

export type List = 'frame' | 'pro';
export type Purpose = 'confirm' | 'download' | 'unsubscribe';
export interface Claims {
  email: string;
  list: List;
  purpose: Purpose;
  /** When the link stops working, in ms. 0 never expires. */
  exp: number;
}

const keyFrom = (secret: string) => createHash('sha256').update(secret).digest();

/** The same claims always make the same token, so a repeated request sends the same email. */
export function createToken({ email, list, purpose, exp }: Claims, secret: string): string {
  const plain = JSON.stringify([email, list, purpose, exp]);
  const iv = createHmac('sha256', secret).update(plain).digest().subarray(0, 12);
  const cipher = createCipheriv('aes-256-gcm', keyFrom(secret), iv);
  const sealed = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), sealed]).toString('base64url');
}

/** The claims, or null when the token is altered, expired or made for something else. */
export function readToken(token: unknown, purpose: Purpose, secret: string, now = Date.now()): Claims | null {
  if (typeof token !== 'string' || token.length > 1000) return null;
  try {
    const raw = Buffer.from(token, 'base64url');
    const decipher = createDecipheriv('aes-256-gcm', keyFrom(secret), raw.subarray(0, 12), { authTagLength: 16 });
    decipher.setAuthTag(raw.subarray(12, 28));
    const plain = Buffer.concat([decipher.update(raw.subarray(28)), decipher.final()]).toString('utf8');
    const [email, list, tokenPurpose, exp] = JSON.parse(plain);
    if (tokenPurpose !== purpose || (exp !== 0 && exp < now)) return null;
    return { email, list, purpose, exp };
  } catch {
    return null;
  }
}
