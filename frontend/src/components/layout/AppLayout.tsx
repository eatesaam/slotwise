import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { FiHome, FiCalendar, FiPlusCircle, FiList, FiUsers, FiGrid, FiMenu, FiX, FiHelpCircle } from 'react-icons/fi';
import styles from '@/styles/layout.module.css';

const navItems = [
  { label: 'Dashboard', href: '/', icon: FiHome },
  { label: 'Calendar', href: '/calendar', icon: FiCalendar },
  { label: 'Booking', href: '/booking', icon: FiPlusCircle },
  { label: 'Appointments', href: '/appointments', icon: FiList },
  { label: 'Clients', href: '/clients', icon: FiUsers },
  { label: 'Services', href: '/services', icon: FiGrid },
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  return (
    <div className={styles.appShell}>
      <button className={styles.mobileToggle} onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMenu />}
      </button>
      <div className={`${styles.backdrop} ${open ? styles.backdropVisible : ''}`} onClick={() => setOpen(false)} />
      <aside className={`${styles.sidebar} ${open ? styles.sidebarOpen : ''}`}>
        <div className={styles.brand}>
          <div className={styles.brandName}>Slotwise</div>
          <div className={styles.brandSub}>Appointment System</div>
        </div>
        <nav className={styles.nav}>
          {navItems.map(item => {
            const active = router.pathname === item.href || (item.href !== '/' && router.pathname.startsWith(item.href));
            return (
              <Link key={item.href} href={item.href} className={`${styles.navItem} ${active ? styles.navItemActive : ''}`} onClick={() => setOpen(false)}>
                <item.icon className={styles.navIcon} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className={styles.userBlock}>
          <div className={styles.userAvatar}>SW</div>
          <div>
            <div className={styles.userName}>Admin</div>
            <div className={styles.userRole}>Manager</div>
          </div>
        </div>
      </aside>
      <main className={styles.main}>{children}</main>
      <Link href="/booking" style={{ position: 'fixed', bottom: 24, right: 24, width: 52, height: 52, borderRadius: '50%', background: 'var(--gradient-header-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.25rem', boxShadow: 'var(--shadow-lg)', zIndex: 50, border: 'none' }}>
        <FiHelpCircle />
      </Link>
    </div>
  );
}