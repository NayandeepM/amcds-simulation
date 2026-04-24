import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'AMCDS - Cyber Defense Dashboard',
  description: 'Autonomous Multi-Agent Cyber Defense System - Real-time monitoring and incident response',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body>
        <div id="app-root" style={{ display: 'flex', minHeight: '100vh' }}>
          <Sidebar />
          <main style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

function Sidebar() {
  const navItems = [
    { href: '/', label: 'Overview', icon: '🛡️' },
    { href: '/topology', label: 'Network', icon: '🌐' },
    { href: '/incidents', label: 'Incidents', icon: '🚨' },
    { href: '/attacks', label: 'Attacks', icon: '⚔️' },
    { href: '/strategies', label: 'Strategies', icon: '🎯' },
  ];

  return (
    <nav style={{
      width: '240px', background: 'var(--color-bg-secondary)', borderRight: '1px solid var(--color-border)',
      padding: '20px 12px', display: 'flex', flexDirection: 'column', gap: '4px',
    }}>
      <div style={{ padding: '12px 16px', marginBottom: '24px' }}>
        <h1 className="gradient-text" style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0 }}>AMCDS</h1>
        <p style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', margin: '4px 0 0' }}>Cyber Defense System</p>
      </div>
      {navItems.map(item => (
        <a key={item.href} href={item.href} style={{
          display: 'flex', alignItems: 'center', gap: '12px', padding: '10px 16px', borderRadius: '8px',
          color: 'var(--color-text-secondary)', textDecoration: 'none', fontSize: '0.875rem',
          transition: 'all 0.2s', fontWeight: 500,
        }}
        onMouseEnter={e => { (e.target as HTMLElement).style.background = 'var(--color-bg-card)'; (e.target as HTMLElement).style.color = 'var(--color-text-primary)'; }}
        onMouseLeave={e => { (e.target as HTMLElement).style.background = 'transparent'; (e.target as HTMLElement).style.color = 'var(--color-text-secondary)'; }}
        >
          <span>{item.icon}</span>
          <span>{item.label}</span>
        </a>
      ))}
    </nav>
  );
}
