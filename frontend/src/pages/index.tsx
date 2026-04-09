import React, { useEffect, useState } from 'react';
import KpiCard from '@/components/dashboard/KpiCard';
import { FiCalendar, FiUsers, FiDollarSign, FiClock } from 'react-icons/fi';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import apiClient from '@/lib/api';
import Link from 'next/link';
import { format } from 'date-fns';

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient.get('/api/dashboard').then(r => setData(r.data)).catch(console.error).finally(() => setLoading(false));
  }, []);

  if (loading) return <div style={{ padding: 40, textAlign: 'center', color: 'var(--color-text-muted)' }}>Loading...</div>;
  if (!data) return <div style={{ padding: 40 }}>Failed to load dashboard</div>;

  const PIE_COLORS = ['#116dff', '#22c55e', '#f59e0b', '#ef4444'];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>Dashboard</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8125rem' }}>Today&apos;s overview — {format(new Date(), 'EEEE, MMMM d, yyyy')}</p>
        </div>
        <Link href="/booking" style={{ background: 'var(--color-secondary)', color: '#fff', padding: '10px 20px', borderRadius: 'var(--radius-pill)', fontSize: '0.875rem', fontWeight: 600, border: 'none' }}>
          + New Booking
        </Link>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 28 }} className="kpi-grid">
        <KpiCard label="Today's Appointments" value={data.todayCount} icon={<FiCalendar />} color="var(--color-info)" bgColor="var(--color-info-bg)" />
        <KpiCard label="Total Clients" value={data.totalClients} icon={<FiUsers />} color="var(--color-success)" bgColor="var(--color-success-bg)" />
        <KpiCard label="Revenue (Today)" value={`$${data.todayRevenue}`} icon={<FiDollarSign />} color="var(--color-warning)" bgColor="var(--color-warning-bg)" />
        <KpiCard label="Available Slots" value={data.availableSlots} icon={<FiClock />} color="#8b5cf6" bgColor="#f5f3ff" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 28 }} className="chart-grid">
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 20, boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 16 }}>Services Distribution</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={data.serviceDistribution || []} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={75} label>
                {(data.serviceDistribution || []).map((_: any, i: number) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 20, boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 16 }}>Weekly Bookings</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={data.weeklyBookings || []}>
              <XAxis dataKey="day" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Bar dataKey="count" fill="#116dff" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 20, boxShadow: 'var(--shadow-sm)' }}>
        <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 16 }}>Today&apos;s Schedule</h3>
        {data.todayAppointments?.length === 0 ? (
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>No appointments scheduled for today</p>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {data.todayAppointments?.map((apt: any) => (
              <div key={apt.id} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '12px 16px', background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-light)' }}>
                <div style={{ background: 'var(--color-primary-light)', color: 'var(--color-primary)', padding: '6px 12px', borderRadius: 'var(--radius-sm)', fontSize: '0.8125rem', fontWeight: 600, whiteSpace: 'nowrap' }}>
                  {apt.start_time}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{apt.client_name}</div>
                  <div style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>{apt.service_name}</div>
                </div>
                <span style={{ fontSize: '0.75rem', padding: '3px 10px', borderRadius: 'var(--radius-pill)', background: apt.status === 'scheduled' ? 'var(--color-info-bg)' : apt.status === 'completed' ? 'var(--color-success-bg)' : 'var(--color-warning-bg)', color: apt.status === 'scheduled' ? 'var(--color-info)' : apt.status === 'completed' ? 'var(--color-success)' : 'var(--color-warning)', fontWeight: 500 }}>
                  {apt.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        @media (max-width: 1024px) { .kpi-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px) { .kpi-grid { grid-template-columns: 1fr !important; } .chart-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </div>
  );
}