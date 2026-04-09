import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();
  const { id } = req.query;
  if (req.method === 'PUT') {
    const { date, start_time, end_time, is_available } = req.body;
    db.prepare('UPDATE time_slots SET date=?, start_time=?, end_time=?, is_available=? WHERE id=?').run(date, start_time, end_time, is_available ? 1 : 0, id);
    return res.json(db.prepare('SELECT * FROM time_slots WHERE id = ?').get(id));
  }
  res.status(405).end();
}