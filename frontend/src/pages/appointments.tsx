import React, { useEffect, useState } from 'react';
import apiClient from '@/lib/api';
import { FiSearch } from 'react-icons/fi';
import DetailDrawer from '@/components/details/DetailDrawer';
import Link from 'next/link';

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [selected, setSelected] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const fetchData = () => {
    setLoading(true);
    let url = '/api/appointments';
    const params = new URLSearchParams();
    if (statusFilter) params.set('status', statusFilter);
    if (params.toString()) url += '?' + params.toString();
    apiClient.get(url).then(r => setAppointments(r.data)).finally(() => setLoading(false));
  };

  useEffect(() => { fetchData(); }, [statusFilter]);

  const filtered = appointments.filter(a =>
    !search || a.client_name?.toLowerCase().includes(search.toLowerCase()) || a.service_name?.toLowerCase().includes(search.toLowerCase())
  );

  const updateStatus = async (id: number, status: string) => {
    await apiClient.put(`/api/appointments/${id}`, { status });
    fetchData();
    setSelected(null);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>Appointments</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8125rem' }}>{filtered.length} total</p>
        </div>
        <Link href="/booking" style={{ background: 'var(--color-secondary)', color: '#fff', padding: '10px 20px', borderRadius: 'var(--radius-pill)', fontSize: '0.875rem', fontWeight: 600 }}>+ New Booking</Link>
      </div>

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ padding: '12px 16px', display: 'flex', gap: 12, borderBottom: '1px solid var(--color-border)', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: 200 }}>
            <FiSearch style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search appointments..." style={{ width: '100%', padding: '8px 8px 8px 32px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', background: 'var(--color-surface-alt)' }} />
          </div>
          <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ padding: '8px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }}>
            <option value="">All Status</option>
            <option value="scheduled">Scheduled</option>
            <option value="completed">Completed</option>
            <option value="cancelled">Cancelled</option>
          </select>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                {['Client', 'Service', 'Date', 'Time', 'Price', 'Status'].map(h => (
                  <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)' }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(a => (
                <tr key={a.id} onClick={() => setSelected(a)} style={{ cursor: 'pointer', borderBottom: '1px solid var(--color-border-light)' }} onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-surface-alt)')} onMouseLeave={e => (e.currentTarget.style.background = '')}>
                  <td style={{ padding: '12px 16px', fontWeight: 600, fontSize: '0.875rem' }}>{a.client_name}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.8125rem' }}>{a.service_name}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.8125rem' }}>{a.date}</td>
                  <td style={{ padding: '12px 16px', fontSize: '0.8125rem' }}>{a.start_time}</td>
                  <td style={{ padding: '12px 16px', fontWeight: 600, fontSize: '0.8125rem' }}>${a.price}</td>
                  <td style={{ padding: '12px 16px' }}>
                    <span style={{ fontSize: '0.75rem', padding: '3px 10px', borderRadius: 'var(--radius-pill)', fontWeight: 500, background: a.status === 'scheduled' ? 'var(--color-info-bg)' : a.status === 'completed' ? 'var(--color-success-bg)' : 'var(--color-danger-bg)', color: a.status === 'scheduled' ? 'var(--color-info)' : a.status === 'completed' ? 'var(--color-success)' : 'var(--color-danger)' }}>{a.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <DetailDrawer open={!!selected} onClose={() => setSelected(null)} title={selected?.client_name || ''} subtitle={selected?.service_name}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ background: 'var(--color-surface-alt)', padding: 16, borderRadius: 'var(--radius-sm)', border: '1px dashed var(--color-border)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 4 }}>Summary</div>
              <div><strong>Date:</strong> {selected.date}</div>
              <div><strong>Time:</strong> {selected.start_time} - {selected.end_time}</div>
              <div><strong>Price:</strong> ${selected.price}</div>
              <div><strong>Status:</strong> {selected.status}</div>
              {selected.notes && <div><strong>Notes:</strong> {selected.notes}</div>}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button onClick={() => updateStatus(selected.id, 'completed')} style={{ flex: 1, padding: '10px', border: '1px solid var(--color-success)', borderRadius: 'var(--radius-sm)', background: 'transparent', color: 'var(--color-success)', fontWeight: 600 }}>Complete</button>
              <button onClick={() => updateStatus(selected.id, 'cancelled')} style={{ flex: 1, padding: '10px', border: '1px solid var(--color-danger)', borderRadius: 'var(--radius-sm)', background: 'transparent', color: 'var(--color-danger)', fontWeight: 600 }}>Cancel</button>
            </div>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}