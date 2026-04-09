import React, { useEffect, useState } from 'react';
import apiClient from '@/lib/api';
import { FiSearch, FiPlus } from 'react-icons/fi';
import DetailDrawer from '@/components/details/DetailDrawer';

export default function ClientsPage() {
  const [clients, setClients] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<any>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ first_name: '', last_name: '', email: '', phone: '', notes: '' });

  const fetchClients = () => apiClient.get('/api/clients').then(r => setClients(r.data));
  useEffect(() => { fetchClients(); }, []);

  const filtered = clients.filter(c => {
    const name = `${c.first_name} ${c.last_name}`.toLowerCase();
    return !search || name.includes(search.toLowerCase()) || c.email?.toLowerCase().includes(search.toLowerCase());
  });

  const selectClient = async (id: number) => {
    const r = await apiClient.get(`/api/clients/${id}`);
    setSelected(r.data);
  };

  const handleAdd = async () => {
    await apiClient.post('/api/clients', form);
    setForm({ first_name: '', last_name: '', email: '', phone: '', notes: '' });
    setShowForm(false);
    fetchClients();
  };

  const handleDelete = async (id: number) => {
    await apiClient.delete(`/api/clients/${id}`);
    setSelected(null);
    fetchClients();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>Clients</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8125rem' }}>{clients.length} total</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} style={{ background: 'var(--color-secondary)', color: '#fff', padding: '10px 20px', borderRadius: 'var(--radius-pill)', fontSize: '0.875rem', fontWeight: 600, border: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
          <FiPlus /> Add Client
        </button>
      </div>

      {showForm && (
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 20, marginBottom: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <input placeholder="First Name" value={form.first_name} onChange={e => setForm({ ...form, first_name: e.target.value })} style={{ padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} />
            <input placeholder="Last Name" value={form.last_name} onChange={e => setForm({ ...form, last_name: e.target.value })} style={{ padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} />
            <input placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} style={{ padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} />
            <input placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} style={{ padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} />
          </div>
          <textarea placeholder="Notes" value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} rows={2} style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', marginBottom: 12, resize: 'vertical' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleAdd} style={{ background: 'var(--color-primary)', color: '#fff', padding: '8px 20px', borderRadius: 'var(--radius-pill)', border: 'none', fontWeight: 600 }}>Save</button>
            <button onClick={() => setShowForm(false)} style={{ padding: '8px 20px', borderRadius: 'var(--radius-pill)', border: '1px solid var(--color-border)', background: 'var(--color-surface)' }}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--color-border)' }}>
          <div style={{ position: 'relative' }}>
            <FiSearch style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--color-text-muted)' }} />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search clients..." style={{ width: '100%', padding: '8px 8px 8px 32px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', background: 'var(--color-surface-alt)' }} />
          </div>
        </div>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
              {['Name', 'Email', 'Phone', 'Created'].map(h => (
                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: '0.6875rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)' }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map(c => (
              <tr key={c.id} onClick={() => selectClient(c.id)} style={{ cursor: 'pointer', borderBottom: '1px solid var(--color-border-light)' }} onMouseEnter={e => (e.currentTarget.style.background = 'var(--color-surface-alt)')} onMouseLeave={e => (e.currentTarget.style.background = '')}>
                <td style={{ padding: '12px 16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'var(--gradient-header-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6875rem', fontWeight: 600 }}>{c.first_name[0]}{c.last_name[0]}</div>
                    <div><div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{c.first_name} {c.last_name}</div></div>
                  </div>
                </td>
                <td style={{ padding: '12px 16px', fontSize: '0.8125rem' }}>{c.email}</td>
                <td style={{ padding: '12px 16px', fontSize: '0.8125rem', color: c.phone ? 'inherit' : 'var(--color-text-muted)' }}>{c.phone || '—'}</td>
                <td style={{ padding: '12px 16px', fontSize: '0.8125rem', color: 'var(--color-text-muted)' }}>{c.created_at?.split('T')[0] || c.created_at?.split(' ')[0]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <DetailDrawer open={!!selected} onClose={() => setSelected(null)} title={selected ? `${selected.first_name} ${selected.last_name}` : ''} subtitle={selected?.email}>
        {selected && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              <div><div style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Phone</div><div style={{ fontWeight: 500 }}>{selected.phone || '—'}</div></div>
              <div><div style={{ fontSize: '0.6875rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Since</div><div style={{ fontWeight: 500 }}>{selected.created_at?.split('T')[0] || selected.created_at?.split(' ')[0]}</div></div>
            </div>
            {selected.notes && <div style={{ background: 'var(--color-surface-alt)', padding: 12, borderRadius: 'var(--radius-sm)', fontSize: '0.8125rem' }}>{selected.notes}</div>}
            <h4 style={{ fontSize: '0.8125rem', fontWeight: 600 }}>Appointment History</h4>
            {selected.appointments?.length === 0 ? <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8125rem' }}>No appointments yet</p> : selected.appointments?.map((a: any) => (
              <div key={a.id} style={{ padding: '10px 12px', background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border-light)' }}>
                <div style={{ fontWeight: 600, fontSize: '0.8125rem' }}>{a.service_name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{a.date} at {a.start_time} · {a.status}</div>
              </div>
            ))}
            <button onClick={() => handleDelete(selected.id)} style={{ padding: '10px', border: '1px solid var(--color-danger)', borderRadius: 'var(--radius-sm)', background: 'transparent', color: 'var(--color-danger)', fontWeight: 600, marginTop: 8 }}>Delete Client</button>
          </div>
        )}
      </DetailDrawer>
    </div>
  );
}