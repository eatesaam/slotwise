import React from 'react';
import styles from './KpiCard.module.css';

interface Props {
  label: string;
  value: string | number;
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

export default function KpiCard({ label, value, icon, color, bgColor }: Props) {
  return (
    <div className={styles.card}>
      <div>
        <div className={styles.label}>{label}</div>
        <div className={styles.value}>{value}</div>
      </div>
      <div className={styles.iconWrap} style={{ background: bgColor, color }}>
        {icon}
      </div>
    </div>
  );
}