import React, { useEffect, useState } from 'react';
import apiClient from '@/lib/api';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<any>(null);
  const [form, setForm] = useState({ name: '', description: '', duration_minutes: 30, price: 0, is_active: true });

  const fetch = () => apiClient.get('/api/services').then(r => setServices(r.data));
  useEffect(() => { fetch(); }, []);

  const handleSave = async () => {
    if (editing) {
      await apiClient.put(`/api/services/${editing.id}`, form);
    } else {
      await apiClient.post('/api/services', form);
    }
    setForm({ name: '', description: '', duration_minutes: 30, price: 0, is_active: true });
    setShowForm(false);
    setEditing(null);
    fetch();
  };

  const handleEdit = (s: any) => {
    setForm({ name: s.name, description: s.description || '', duration_minutes: s.duration_minutes, price: s.price, is_active: !!s.is_active });
    setEditing(s);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    await apiClient.delete(`/api/services/${id}`);
    fetch();
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>Services</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8125rem' }}>{services.length} services</p>
        </div>
        <button onClick={() => { setEditing(null); setForm({ name: '', description: '', duration_minutes: 30, price: 0, is_active: true }); setShowForm(!showForm); }} style={{ background: 'var(--color-secondary)', color: '#fff', padding: '10px 20px', borderRadius: 'var(--radius-pill)', fontSize: '0.875rem', fontWeight: 600, border: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
          <FiPlus /> Add Service
        </button>
      </div>

      {showForm && (
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 20, marginBottom: 16 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginBottom: 12 }}>
            <input placeholder="Service Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={{ padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} />
            <input placeholder="Price" type="number" value={form.price} onChange={e => setForm({ ...form, price: Number(e.target.value) })} style={{ padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} />
            <input placeholder="Duration (minutes)" type="number" value={form.duration_minutes} onChange={e => setForm({ ...form, duration_minutes: Number(e.target.value) })} style={{ padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)' }} />
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.875rem' }}>
              <input type="checkbox" checked={form.is_active} onChange={e => setForm({ ...form, is_active: e.target.checked })} /> Active
            </label>
          </div>
          <textarea placeholder="Description" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} rows={2} style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', marginBottom: 12, resize: 'vertical' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={handleSave} style={{ background: 'var(--color-primary)', color: '#fff', padding: '8px 20px', borderRadius: 'var(--radius-pill)', border: 'none', fontWeight: 600 }}>{editing ? 'Update' : 'Save'}</button>
            <button onClick={() => { setShowForm(false); setEditing(null); }} style={{ padding: '8px 20px', borderRadius: 'var(--radius-pill)', border: '1px solid var(--color-border)', background: 'var(--color-surface)' }}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 16 }}>
        {services.map(s => (
          <div key={s.id} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 20, boxShadow: 'var(--shadow-sm)', position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
              <h3 style={{ fontSize: '1rem', fontWeight: 600, fontFamily: 'var(--font-heading)' }}>{s.name}</h3>
              <span style={{ fontSize: '0.6875rem', padding: '2px 8px', borderRadius: 'var(--radius-pill)', background: s.is_active ? 'var(--color-success-bg)' : 'var(--color-danger-bg)', color: s.is_active ? 'var(--color-success)' : 'var(--color-danger)', fontWeight: 500 }}>
                {s.is_active ? 'Active' : 'Inactive'}
              </span>
            </div>
            <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', marginBottom: 12 }}>{s.description || 'No description'}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ fontSize: '1.125rem', fontWeight: 700, color: 'var(--color-primary)' }}>${s.price}</span>
                <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginLeft: 8 }}>{s.duration_minutes} min</span>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button onClick={() => handleEdit(s)} style={{ background: 'var(--color-surface-alt)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '6px 8px', color: 'var(--color-text-secondary)' }}><FiEdit2 size={14} /></button>
                <button onClick={() => handleDelete(s.id)} style={{ background: 'var(--color-danger-bg)', border: '1px solid var(--color-danger)33', borderRadius: 'var(--radius-sm)', padding: '6px 8px', color: 'var(--color-danger)' }}><FiTrash2 size={14} /></button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}