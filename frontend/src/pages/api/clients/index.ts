import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();
  if (req.method === 'GET') {
    const clients = db.prepare('SELECT * FROM clients ORDER BY created_at DESC').all();
    return res.json(clients);
  }
  if (req.method === 'POST') {
    const { first_name, last_name, email, phone, notes } = req.body;
    const result = db.prepare('INSERT INTO clients (first_name, last_name, email, phone, notes) VALUES (?, ?, ?, ?, ?)').run(first_name, last_name, email, phone || null, notes || null);
    const client = db.prepare('SELECT * FROM clients WHERE id = ?').get(result.lastInsertRowid);
    return res.status(201).json(client);
  }
  res.status(405).end();
}