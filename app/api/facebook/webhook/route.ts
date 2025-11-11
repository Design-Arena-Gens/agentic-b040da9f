import { NextResponse } from 'next/server';
import { verifyFacebookSignature, sendFacebookMessage } from '@/lib/facebook';
import { generateAiReply } from '@/lib/ai';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode === 'subscribe' && token && challenge) {
    if (token === process.env.FACEBOOK_VERIFY_TOKEN) {
      return new Response(challenge, { status: 200, headers: { 'Content-Type': 'text/plain' } });
    } else {
      return new Response('Verification token mismatch', { status: 403 });
    }
  }

  return NextResponse.json({ ok: true });
}

export async function POST(request: Request) {
  const appSecret = process.env.FACEBOOK_APP_SECRET || '';
  const signature = request.headers.get('x-hub-signature-256');

  const rawBody = await request.text();
  if (!verifyFacebookSignature(appSecret, rawBody, signature)) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  let body: any;
  try { body = JSON.parse(rawBody); } catch {
    return NextResponse.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  if (body.object !== 'page') {
    return NextResponse.json({ status: 'ignored' });
  }

  const tasks: Promise<any>[] = [];
  for (const entry of body.entry || []) {
    for (const event of entry.messaging || []) {
      if (event.message && event.sender && event.sender.id) {
        const senderId: string = event.sender.id;
        const text: string = (event.message.text || '').toString();
        const promise = (async () => {
          const reply = await generateAiReply(text);
          await sendFacebookMessage(senderId, reply);
        })();
        tasks.push(promise);
      }
    }
  }

  await Promise.all(tasks);
  return NextResponse.json({ ok: true });
}
