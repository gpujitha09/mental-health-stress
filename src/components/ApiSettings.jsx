import React, { useState } from 'react';
import { Key, X, Shield, ExternalLink } from 'lucide-react';

export default function ApiSettings({ currentKey, onSave, onClose }) {
  const [apiKey, setApiKey] = useState(currentKey || '');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(apiKey);
  };

  return (
    <div className="glass-panel animate-fade-in" style={{
      width: '100%', maxWidth: '440px', padding: '32px',
      position: 'relative'
    }}>
      <button 
        onClick={onClose}
        className="btn-icon-ghost"
        style={{ position: 'absolute', top: '16px', right: '16px' }}
      >
        <X size={20} />
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <div style={{
          width: '36px', height: '36px', borderRadius: '50%',
          background: 'rgba(59, 130, 246, 0.1)', color: 'var(--accent-blue)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <Key size={18} />
        </div>
        <h2 style={{ fontSize: '20px', margin: 0 }}>API Settings</h2>
      </div>

      <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginBottom: '24px', lineHeight: '1.6' }}>
        To use MindScan, enter your Google Gemini API Key. 
        It is stored locally in your browser and never sent anywhere except directly to Google for inference.
      </p>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '24px' }}>
          <label style={{ display: 'block', fontSize: '13px', fontWeight: 500, color: 'var(--text-muted)', marginBottom: '8px' }}>
            Google Gemini API Key
          </label>
          <input 
            type="password"
            value={apiKey}
            onChange={(e) => setApiKey(e.target.value)}
            placeholder="AIza..."
            style={{
              width: '100%', padding: '12px 16px', borderRadius: 'var(--radius-sm)',
              background: '#080808', border: '1px solid var(--border-subtle)',
              color: '#fff', fontSize: '15px', fontFamily: 'var(--font-sans)',
              outline: 'none', transition: 'border-color 0.2s'
            }}
            onFocus={(e) => e.target.style.borderColor = 'var(--accent-blue)'}
            onBlur={(e) => e.target.style.borderColor = 'var(--border-subtle)'}
          />
        </div>

        <div style={{ 
          display: 'flex', alignItems: 'center', gap: '8px', 
          backgroundColor: 'rgba(16, 185, 129, 0.05)', padding: '12px', 
          borderRadius: 'var(--radius-sm)', border: '1px solid rgba(16, 185, 129, 0.1)',
          marginBottom: '24px'
        }}>
          <Shield size={16} color="var(--accent-green)" />
          <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Keys are stored in your device's LocalStorage.</span>
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'space-between', alignItems: 'center' }}>
          <a 
            href="https://aistudio.google.com/app/apikey" 
            target="_blank" rel="noreferrer"
            style={{ 
              display: 'flex', alignItems: 'center', gap: '4px',
              fontSize: '13px', color: 'var(--accent-blue)', textDecoration: 'none',
              transition: 'opacity 0.2s' 
            }}
            onMouseOver={(e) => e.target.style.opacity = '0.8'}
            onMouseOut={(e) => e.target.style.opacity = '1'}
          >
            Get Free API Key <ExternalLink size={12} />
          </a>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button type="button" onClick={onClose} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={!apiKey.trim()}>
              Save Key
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
