import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();
  const { id } = req.query;
  if (req.method === 'GET') {
    const client = db.prepare('SELECT * FROM clients WHERE id = ?').get(id);
    if (!client) return res.status(404).json({ error: 'Not found' });
    const history = db.prepare(`
      SELECT a.*, s.name as service_name, ts.date, ts.start_time FROM appointments a
      JOIN services s ON a.service_id = s.id
      JOIN time_slots ts ON a.time_slot_id = ts.id
      WHERE a.client_id = ? ORDER BY ts.date DESC
    `).all(id);
    return res.json({ ...(client as any), appointments: history });
  }
  if (req.method === 'PUT') {
    const { first_name, last_name, email, phone, notes } = req.body;
    db.prepare('UPDATE clients SET first_name=?, last_name=?, email=?, phone=?, notes=? WHERE id=?').run(first_name, last_name, email, phone, notes, id);
    return res.json(db.prepare('SELECT * FROM clients WHERE id = ?').get(id));
  }
  if (req.method === 'DELETE') {
    db.prepare('DELETE FROM clients WHERE id = ?').run(id);
    return res.status(204).end();
  }
  res.status(405).end();
}