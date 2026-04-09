import React from 'react';
import { FiHelpCircle } from 'react-icons/fi';

export default function SupportFab() {
  return (
    <button style={{ position: 'fixed', bottom: 24, right: 24, width: 52, height: 52, borderRadius: '50%', background: 'var(--gradient-header-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', boxShadow: 'var(--shadow-lg)', zIndex: 50, border: 'none' }}>
      <FiHelpCircle />
    </button>
  );
}