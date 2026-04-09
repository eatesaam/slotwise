import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();
  const { id } = req.query;
  if (req.method === 'PUT') {
    const { name, description, duration_minutes, price, is_active } = req.body;
    db.prepare('UPDATE services SET name=?, description=?, duration_minutes=?, price=?, is_active=? WHERE id=?').run(name, description, duration_minutes, price, is_active ? 1 : 0, id);
    return res.json(db.prepare('SELECT * FROM services WHERE id = ?').get(id));
  }
  if (req.method === 'DELETE') {
    db.prepare('DELETE FROM services WHERE id = ?').run(id);
    return res.status(204).end();
  }
  res.status(405).end();
}