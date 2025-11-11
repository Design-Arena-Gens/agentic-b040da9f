import { NextResponse } from 'next/server';
import { generateAiReply } from '@/lib/ai';

export async function POST(request: Request) {
  let text = '';
  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('application/json')) {
    const body = await request.json();
    text = (body?.text || '').toString();
  } else {
    const form = await request.formData();
    text = (form.get('text') || '').toString();
  }

  const reply = await generateAiReply(text || 'Bonjour');
  return NextResponse.json({ input: text, reply });
}
