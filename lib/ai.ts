import OpenAI from 'openai';

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;

export async function generateAiReply(userMessage: string, context?: { pageName?: string }): Promise<string> {
  const cleaned = (userMessage || '').toString().trim();
  const pageName = context?.pageName || 'votre page Facebook';

  if (!openai) {
    return cleaned
      ? `Merci pour votre message concernant ${pageName}. Nous vous r?pondrons tr?s bient?t.\n\nR?sum?: ${cleaned.slice(0, 200)}`
      : `Bonjour ! Comment puis-je vous aider aujourd'hui ?`;
  }

  const system = `Tu es un assistant utile et professionnel qui r?pond aux messages re?us sur la page Facebook "${pageName}".\n- Reste bref, clair et amical.\n- Si on demande des infos sp?cifiques (horaires, prix, contact), propose des ?tapes concr?tes.\n- Si tu n'es pas s?r, propose de mettre en relation avec un humain.`;

  const completion = await openai.chat.completions.create({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: system },
      { role: 'user', content: cleaned || 'Bonjour' },
    ],
    temperature: 0.4,
  });

  const text = completion.choices?.[0]?.message?.content?.trim();
  return text || 'Merci pour votre message !';
}
