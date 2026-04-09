import React, { useEffect, useState } from 'react';
import apiClient from '@/lib/api';
import { format, addDays, startOfWeek, isSameDay, parseISO } from 'date-fns';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [appointments, setAppointments] = useState<any[]>([]);
  const [slots, setSlots] = useState<any[]>([]);
  const [selectedDate, setSelectedDate] = useState(format(new Date(), 'yyyy-MM-dd'));

  useEffect(() => {
    apiClient.get('/api/appointments').then(r => setAppointments(r.data));
  }, []);

  useEffect(() => {
    apiClient.get(`/api/timeslots?date=${selectedDate}`).then(r => setSlots(r.data));
  }, [selectedDate]);

  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
  const days = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const dayAppts = appointments.filter(a => a.date === selectedDate);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h1 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)' }}>Calendar</h1>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={() => setCurrentDate(addDays(currentDate, -7))} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '8px 12px' }}><FiChevronLeft /></button>
          <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{format(weekStart, 'MMM d')} – {format(addDays(weekStart, 6), 'MMM d, yyyy')}</span>
          <button onClick={() => setCurrentDate(addDays(currentDate, 7))} style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', padding: '8px 12px' }}><FiChevronRight /></button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 8, marginBottom: 24 }}>
        {days.map(d => {
          const ds = format(d, 'yyyy-MM-dd');
          const isSelected = ds === selectedDate;
          const count = appointments.filter(a => a.date === ds).length;
          return (
            <button key={ds} onClick={() => setSelectedDate(ds)} style={{
              background: isSelected ? 'var(--color-primary)' : 'var(--color-surface)',
              color: isSelected ? '#fff' : 'var(--color-text-primary)',
              border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)',
              padding: '16px 8px', textAlign: 'center', cursor: 'pointer',
            }}>
              <div style={{ fontSize: '0.6875rem', textTransform: 'uppercase', opacity: 0.7 }}>{format(d, 'EEE')}</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, fontFamily: 'var(--font-heading)' }}>{format(d, 'd')}</div>
              {count > 0 && <div style={{ fontSize: '0.6875rem', marginTop: 4, background: isSelected ? 'rgba(255,255,255,0.3)' : 'var(--color-primary-light)', color: isSelected ? '#fff' : 'var(--color-primary)', borderRadius: 'var(--radius-pill)', padding: '2px 8px' }}>{count} appt{count > 1 ? 's' : ''}</div>}
            </button>
          );
        })}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 20 }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 12 }}>Appointments — {format(parseISO(selectedDate), 'MMM d')}</h3>
          {dayAppts.length === 0 ? <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8125rem' }}>No appointments</p> : dayAppts.map(a => (
            <div key={a.id} style={{ padding: '10px 12px', background: 'var(--color-surface-alt)', borderRadius: 'var(--radius-sm)', marginBottom: 8, border: '1px solid var(--color-border-light)' }}>
              <div style={{ fontWeight: 600, fontSize: '0.8125rem' }}>{a.start_time} — {a.client_name}</div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{a.service_name}</div>
            </div>
          ))}
        </div>
        <div style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', padding: 20 }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 600, marginBottom: 12 }}>Time Slots</h3>
          {slots.length === 0 ? <p style={{ color: 'var(--color-text-muted)', fontSize: '0.8125rem' }}>No slots for this day</p> : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 8 }}>
              {slots.map((s: any) => (
                <div key={s.id} style={{
                  padding: '10px', borderRadius: 'var(--radius-sm)', textAlign: 'center', fontSize: '0.8125rem', fontWeight: 500,
                  background: s.is_available ? 'var(--color-success-bg)' : 'var(--color-danger-bg)',
                  color: s.is_available ? 'var(--color-success)' : 'var(--color-danger)',
                  border: `1px solid ${s.is_available ? 'var(--color-success)' : 'var(--color-danger)'}22`,
                }}>
                  {s.start_time} - {s.end_time}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}