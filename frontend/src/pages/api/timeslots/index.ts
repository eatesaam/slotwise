import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();
  if (req.method === 'GET') {
    const { date } = req.query;
    if (date) {
      return res.json(db.prepare('SELECT * FROM time_slots WHERE date = ? ORDER BY start_time').all(date));
    }
    return res.json(db.prepare('SELECT * FROM time_slots ORDER BY date, start_time').all());
  }
  if (req.method === 'POST') {
    const { date, start_time, end_time, is_available } = req.body;
    const result = db.prepare('INSERT INTO time_slots (date, start_time, end_time, is_available) VALUES (?,?,?,?)').run(date, start_time, end_time, is_available !== false ? 1 : 0);
    return res.status(201).json(db.prepare('SELECT * FROM time_slots WHERE id = ?').get(result.lastInsertRowid));
  }
  res.status(405).end();
}