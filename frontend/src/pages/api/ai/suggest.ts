import type { NextApiRequest, NextApiResponse } from 'next';
import OpenAI from 'openai';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') return res.status(405).end();
  const { prompt } = req.body;
  if (!process.env.OPENAI_API_KEY) return res.status(500).json({ error: 'OpenAI not configured' });
  try {
    const client = new OpenAI();
    const completion = await client.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [{ role: 'user', content: prompt }],
      max_tokens: 200,
    });
    res.json({ result: completion.choices[0]?.message?.content });
  } catch (e: any) {
    res.status(500).json({ error: e.message });
  }
}