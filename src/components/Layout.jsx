import React from 'react';
import { Activity, Settings } from 'lucide-react';

export default function Layout({ children, onOpenSettings }) {
  return (
    <div className="layout-wrapper" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* Header */}
      <header className="glass-panel" style={{ 
        position: 'sticky', top: '16px', zIndex: 100, 
        margin: '16px auto', width: 'calc(100% - 32px)', maxWidth: '1000px',
        padding: '16px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ 
            width: '40px', height: '40px', borderRadius: 'var(--radius-sm)',
            background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff'
          }}>
            <Activity size={20} />
          </div>
          <div>
            <h1 style={{ fontSize: '18px', margin: 0, color: 'var(--text-primary)' }}>MindScan AI</h1>
            <p style={{ fontSize: '12px', margin: 0, color: 'var(--text-secondary)', letterSpacing: '1px', textTransform: 'uppercase' }}>
              Mental Health Analysis
            </p>
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            className="btn-icon-ghost" 
            onClick={onOpenSettings} 
            title="API Settings"
          >
            <Settings size={20} />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="container" style={{ flex: 1, padding: '40px 24px', width: '100%' }}>
        {children}
      </main>

      {/* Footer */}
      <footer style={{ 
        padding: '24px', textAlign: 'center', color: 'var(--text-muted)', 
        fontSize: '13px', borderTop: '1px solid var(--border-subtle)', marginTop: '40px' 
      }}>
        <p>MindScan AI is an exploratory tool powered by LLMs. It is not a clinical diagnostic system.</p>
        <p style={{ marginTop: '4px' }}>Please seek a professional if you're in crisis.</p>
      </footer>
    </div>
  );
}
