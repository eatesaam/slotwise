import React, { useEffect, useState } from 'react';
import apiClient from '@/lib/api';
import { format, addDays } from 'date-fns';
import { FiCheck } from 'react-icons/fi';
import { useRouter } from 'next/router';

export default function BookingPage() {
  const router = useRouter();
  const [services, setServices] = useState<any[]>([]);
  const [clients, setClients] = useState<any[]>([]);
  const [slots, setSlots] = useState<any[]>([]);
  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [selectedClient, setSelectedClient] = useState<number | null>(null);
  const [notes, setNotes] = useState('');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => { apiClient.get('/api/services').then(r => setServices(r.data.filter((s: any) => s.is_active))); }, []);
  useEffect(() => { apiClient.get('/api/clients').then(r => setClients(r.data)); }, []);
  useEffect(() => { apiClient.get(`/api/timeslots?date=${selectedDate}`).then(r => setSlots(r.data.filter((s: any) => s.is_available))); }, [selectedDate]);

  const dates = Array.from({ length: 7 }, (_, i) => format(addDays(new Date(), i), 'yyyy-MM-dd'));

  const handleSubmit = async () => {
    if (!selectedClient || !selectedService || !selectedSlot) return;
    setSubmitting(true);
    try {
      await apiClient.post('/api/appointments', { client_id: selectedClient, service_id: selectedService, time_slot_id: selectedSlot, notes });
      setSuccess(true);
    } catch { alert('Booking failed'); }
    setSubmitting(false);
  };

  if (success) return (
    <div style={{ textAlign: 'center', padding: '80px 20px' }}>
      <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'var(--color-success-bg)', color: 'var(--color-success)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', fontSize: '2rem' }}><FiCheck /></div>
      <h2 style={{ fontFamily: 'var(--font-heading)', marginBottom: 8 }}>Booking Confirmed!</h2>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 24, fontSize: '0.875rem' }}>Appointment has been scheduled successfully.</p>
      <button onClick={() => router.push('/appointments')} style={{ background: 'var(--color-secondary)', color: '#fff', padding: '10px 24px', borderRadius: 'var(--radius-pill)', border: 'none', fontWeight: 600 }}>View Appointments</button>
    </div>
  );

  const svc = services.find(s => s.id === selectedService);

  return (
    <div>
      <h1 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', marginBottom: 4 }}>Book Appointment</h1>
      <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8125rem', marginBottom: 24 }}>Step {step} of 3</p>

      <div style={{ display: 'flex', gap: 4, marginBottom: 28 }}>
        {[1, 2, 3].map(s => <div key={s} style={{ flex: 1, height: 4, borderRadius: 2, background: s <= step ? 'var(--color-primary)' : 'var(--color-border)' }} />)}
      </div>

      {step === 1 && (
        <div>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 16 }}>Select a Service</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))', gap: 12 }}>
            {services.map(s => (
              <button key={s.id} onClick={() => { setSelectedService(s.id); setStep(2); }} style={{
                background: selectedService === s.id ? 'var(--color-primary-light)' : 'var(--color-surface)',
                border: `2px solid ${selectedService === s.id ? 'var(--color-primary)' : 'var(--color-border)'}`,
                borderRadius: 'var(--radius-md)', padding: 16, textAlign: 'left', cursor: 'pointer',
              }}>
                <div style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: 4 }}>{s.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginBottom: 8 }}>{s.description}</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
                  <span>{s.duration_minutes} min</span>
                  <span style={{ fontWeight: 700, color: 'var(--color-primary)' }}>${s.price}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 16 }}>Pick Date & Time</h3>
          <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
            {dates.map(d => (
              <button key={d} onClick={() => setSelectedDate(d)} style={{
                padding: '10px 16px', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)',
                background: d === selectedDate ? 'var(--color-primary)' : 'var(--color-surface)',
                color: d === selectedDate ? '#fff' : 'var(--color-text-primary)', fontWeight: 500, fontSize: '0.8125rem',
              }}>
                {format(new Date(d + 'T00:00'), 'EEE, MMM d')}
              </button>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))', gap: 8 }}>
            {slots.length === 0 ? <p style={{ color: 'var(--color-text-muted)', gridColumn: '1/-1' }}>No available slots</p> : slots.map(s => (
              <button key={s.id} onClick={() => { setSelectedSlot(s.id); setStep(3); }} style={{
                padding: '12px', borderRadius: 'var(--radius-sm)', textAlign: 'center', fontWeight: 600, fontSize: '0.8125rem',
                background: selectedSlot === s.id ? 'var(--color-primary)' : 'var(--color-success-bg)',
                color: selectedSlot === s.id ? '#fff' : 'var(--color-success)',
                border: `1px solid ${selectedSlot === s.id ? 'var(--color-primary)' : 'var(--color-success)'}33`,
              }}>
                {s.start_time} - {s.end_time}
              </button>
            ))}
          </div>
          <button onClick={() => setStep(1)} style={{ marginTop: 16, background: 'none', border: 'none', color: 'var(--color-text-muted)', fontSize: '0.8125rem' }}>← Back</button>
        </div>
      )}

      {step === 3 && (
        <div style={{ maxWidth: 480 }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 16 }}>Confirm Booking</h3>
          {svc && (
            <div style={{ background: 'var(--color-surface-alt)', padding: 16, borderRadius: 'var(--radius-md)', marginBottom: 16, border: '1px dashed var(--color-border)' }}>
              <div style={{ fontWeight: 600 }}>{svc.name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{svc.duration_minutes} min · ${svc.price}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', marginTop: 4 }}>{selectedDate} · {slots.find(s => s.id === selectedSlot)?.start_time}</div>
            </div>
          )}
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 500, marginBottom: 4, color: 'var(--color-text-secondary)' }}>Client</label>
          <select value={selectedClient || ''} onChange={e => setSelectedClient(Number(e.target.value))} style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', marginBottom: 12, background: 'var(--color-surface)' }}>
            <option value="">Select client...</option>
            {clients.map(c => <option key={c.id} value={c.id}>{c.first_name} {c.last_name}</option>)}
          </select>
          <label style={{ display: 'block', fontSize: '0.75rem', fontWeight: 500, marginBottom: 4, color: 'var(--color-text-secondary)' }}>Notes (optional)</label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={3} style={{ width: '100%', padding: '10px 12px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', marginBottom: 16, resize: 'vertical', background: 'var(--color-surface)' }} />
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setStep(2)} style={{ padding: '10px 20px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-pill)', background: 'var(--color-surface)', fontWeight: 500 }}>Back</button>
            <button onClick={handleSubmit} disabled={!selectedClient || submitting} style={{ padding: '10px 24px', borderRadius: 'var(--radius-pill)', background: 'var(--color-secondary)', color: '#fff', border: 'none', fontWeight: 600, opacity: !selectedClient || submitting ? 0.5 : 1 }}>
              {submitting ? 'Booking...' : 'Confirm Booking'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}