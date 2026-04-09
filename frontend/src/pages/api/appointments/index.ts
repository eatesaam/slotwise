import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();
  if (req.method === 'GET') {
    const { status, date } = req.query;
    let query = `SELECT a.*, c.first_name || ' ' || c.last_name as client_name, s.name as service_name, s.price, ts.date, ts.start_time, ts.end_time
      FROM appointments a JOIN clients c ON a.client_id = c.id JOIN services s ON a.service_id = s.id JOIN time_slots ts ON a.time_slot_id = ts.id WHERE 1=1`;
    const params: any[] = [];
    if (status) { query += ' AND a.status = ?'; params.push(status); }
    if (date) { query += ' AND ts.date = ?'; params.push(date); }
    query += ' ORDER BY ts.date DESC, ts.start_time';
    return res.json(db.prepare(query).all(...params));
  }
  if (req.method === 'POST') {
    const { client_id, service_id, time_slot_id, notes } = req.body;
    db.prepare('UPDATE time_slots SET is_available = 0 WHERE id = ?').run(time_slot_id);
    const result = db.prepare('INSERT INTO appointments (client_id, service_id, time_slot_id, status, notes) VALUES (?,?,?,?,?)').run(client_id, service_id, time_slot_id, 'scheduled', notes || null);
    const apt = db.prepare(`SELECT a.*, c.first_name || ' ' || c.last_name as client_name, s.name as service_name, ts.date, ts.start_time
      FROM appointments a JOIN clients c ON a.client_id = c.id JOIN services s ON a.service_id = s.id JOIN time_slots ts ON a.time_slot_id = ts.id WHERE a.id = ?`).get(result.lastInsertRowid);
    return res.status(201).json(apt);
  }
  res.status(405).end();
}