import crypto from 'crypto';

export function verifyFacebookSignature(appSecret: string, rawBody: string, signatureHeader?: string | null): boolean {
  if (!appSecret) return true; // if not configured, skip verification
  if (!signatureHeader) return false;
  const expected = 'sha256=' + crypto.createHmac('sha256', appSecret).update(rawBody, 'utf-8').digest('hex');
  try {
    const a = Buffer.from(expected);
    const b = Buffer.from(signatureHeader);
    if (a.length !== b.length) return false;
    return crypto.timingSafeEqual(a, b);
  } catch {
    return false;
  }
}

export async function sendFacebookMessage(recipientId: string, text: string): Promise<{ ok: boolean; status: number; body?: unknown }> {
  const pageAccessToken = process.env.FACEBOOK_PAGE_ACCESS_TOKEN;
  if (!pageAccessToken) {
    console.warn('FACEBOOK_PAGE_ACCESS_TOKEN is not set. Skipping send.');
    return { ok: false, status: 0 };
  }

  const truncated = text.length > 1800 ? text.slice(0, 1797) + '...' : text;
  const url = `https://graph.facebook.com/v20.0/me/messages?access_token=${encodeURIComponent(pageAccessToken)}`;

  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_type: 'RESPONSE',
      recipient: { id: recipientId },
      message: { text: truncated },
    }),
  });

  let body: unknown = undefined;
  try { body = await res.json(); } catch {}
  if (!res.ok) {
    console.error('Failed to send FB message', res.status, body);
  }
  return { ok: res.ok, status: res.status, body };
}
