import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();
  if (req.method === 'GET') {
    return res.json(db.prepare('SELECT * FROM services ORDER BY name').all());
  }
  if (req.method === 'POST') {
    const { name, description, duration_minutes, price, is_active } = req.body;
    const result = db.prepare('INSERT INTO services (name, description, duration_minutes, price, is_active) VALUES (?,?,?,?,?)').run(name, description || null, duration_minutes, price, is_active ? 1 : 0);
    return res.status(201).json(db.prepare('SELECT * FROM services WHERE id = ?').get(result.lastInsertRowid));
  }
  res.status(405).end();
}