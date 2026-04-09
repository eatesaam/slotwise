import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();
  const { id } = req.query;
  if (req.method === 'GET') {
    const apt = db.prepare(`SELECT a.*, c.first_name || ' ' || c.last_name as client_name, c.email as client_email, c.phone as client_phone,
      s.name as service_name, s.price, s.duration_minutes, ts.date, ts.start_time, ts.end_time
      FROM appointments a JOIN clients c ON a.client_id = c.id JOIN services s ON a.service_id = s.id JOIN time_slots ts ON a.time_slot_id = ts.id WHERE a.id = ?`).get(id);
    if (!apt) return res.status(404).json({ error: 'Not found' });
    return res.json(apt);
  }
  if (req.method === 'PUT') {
    const { status, notes } = req.body;
    if (status) db.prepare('UPDATE appointments SET status = ? WHERE id = ?').run(status, id);
    if (notes !== undefined) db.prepare('UPDATE appointments SET notes = ? WHERE id = ?').run(notes, id);
    if (status === 'cancelled') {
      const apt = db.prepare('SELECT time_slot_id FROM appointments WHERE id = ?').get(id) as any;
      if (apt) db.prepare('UPDATE time_slots SET is_available = 1 WHERE id = ?').run(apt.time_slot_id);
    }
    return res.json(db.prepare('SELECT * FROM appointments WHERE id = ?').get(id));
  }
  if (req.method === 'DELETE') {
    const apt = db.prepare('SELECT time_slot_id FROM appointments WHERE id = ?').get(id) as any;
    if (apt) db.prepare('UPDATE time_slots SET is_available = 1 WHERE id = ?').run(apt.time_slot_id);
    db.prepare('DELETE FROM appointments WHERE id = ?').run(id);
    return res.status(204).end();
  }
  res.status(405).end();
}