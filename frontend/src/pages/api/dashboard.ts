import type { NextApiRequest, NextApiResponse } from 'next';
import { getDb } from '@/lib/db';
import { format, subDays } from 'date-fns';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  const db = getDb();
  const today = format(new Date(), 'yyyy-MM-dd');

  const todayAppts = db.prepare(`
    SELECT a.*, c.first_name || ' ' || c.last_name as client_name, s.name as service_name, ts.start_time, ts.end_time
    FROM appointments a
    JOIN clients c ON a.client_id = c.id
    JOIN services s ON a.service_id = s.id
    JOIN time_slots ts ON a.time_slot_id = ts.id
    WHERE ts.date = ? ORDER BY ts.start_time
  `).all(today);

  const todayCount = todayAppts.length;
  const totalClients = (db.prepare('SELECT COUNT(*) as c FROM clients').get() as any).c;
  const todayRevenue = (db.prepare(`
    SELECT COALESCE(SUM(s.price), 0) as total FROM appointments a
    JOIN services s ON a.service_id = s.id
    JOIN time_slots ts ON a.time_slot_id = ts.id
    WHERE ts.date = ?
  `).get(today) as any).total;
  const availableSlots = (db.prepare('SELECT COUNT(*) as c FROM time_slots WHERE date >= ? AND is_available = 1').get(today) as any).c;

  const serviceDistribution = db.prepare(`
    SELECT s.name, COUNT(*) as count FROM appointments a JOIN services s ON a.service_id = s.id GROUP BY s.id
  `).all();

  const weeklyBookings = [];
  for (let i = 6; i >= 0; i--) {
    const d = format(subDays(new Date(), i), 'yyyy-MM-dd');
    const c = (db.prepare('SELECT COUNT(*) as c FROM appointments a JOIN time_slots ts ON a.time_slot_id = ts.id WHERE ts.date = ?').get(d) as any).c;
    weeklyBookings.push({ day: format(subDays(new Date(), i), 'EEE'), count: c });
  }

  res.json({ todayCount, totalClients, todayRevenue, availableSlots, todayAppointments: todayAppts, serviceDistribution, weeklyBookings });
}