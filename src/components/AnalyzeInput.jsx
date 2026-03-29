import React from 'react';
import { Sparkles, AlertCircle } from 'lucide-react';

const SAMPLES = [
  "I've been struggling to sleep lately. Everything feels overwhelming and I can't seem to focus on anything at work.",
  "Had a great day! Finished my project early and spent time with friends. Feeling grateful and energized.",
  "I don't know what's wrong with me. I feel empty and disconnected from everything around me.",
  "Just a normal day, nothing special happened. Kind of bored but fine overall."
];

export default function AnalyzeInput({ text, setText, onAnalyze, loading, error }) {
  const wordCount = text.trim() ? text.trim().split(/\s+/).length : 0;
  const minWords = 5;
  const isReady = wordCount >= minWords;

  return (
    <div className="glass-panel" style={{ padding: '32px' }}>
      
      <div style={{ position: 'relative', marginBottom: '24px' }}>
         <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Share what's on your mind — a journal entry, how your day went, how you're feeling, or anything weighing on you..."
          style={{
            width: '100%', minHeight: '240px', background: 'rgba(0,0,0,0.3)',
            border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-md)',
            color: 'var(--text-primary)', fontSize: '16px', lineHeight: '1.8',
            padding: '24px', resize: 'vertical', fontFamily: 'var(--font-sans)',
            outline: 'none', transition: 'border-color 0.3s, background 0.3s'
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--accent-blue)';
            e.target.style.background = 'rgba(0,0,0,0.5)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'var(--border-subtle)';
            e.target.style.background = 'rgba(0,0,0,0.3)';
          }}
        />
        
        <div style={{ 
          position: 'absolute', bottom: '16px', right: '24px',
          fontSize: '13px', color: isReady ? 'var(--text-secondary)' : 'var(--accent-orange)',
          fontWeight: 500, fontFamily: 'var(--font-display)',
          background: 'rgba(0,0,0,0.6)', padding: '4px 12px', borderRadius: '100px',
          backdropFilter: 'blur(4px)'
        }}>
          {wordCount} {wordCount === 1 ? 'word' : 'words'}
          {!isReady && wordCount > 0 && ` (need ${minWords})`}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '16px', flexDirection: 'column' }}>
        <button 
          className="btn-primary" 
          onClick={onAnalyze} 
          disabled={loading || !isReady}
          style={{ width: '100%', padding: '16px', fontSize: '16px', borderRadius: 'var(--radius-md)' }}
        >
          {loading ? (
            <>
              <div className="animate-spin wait" style={{ 
                width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', 
                borderTopColor: '#fff', borderRadius: '50%' 
              }} />
              Analyzing Patterns...
            </>
          ) : (
            <>
              <Sparkles size={20} /> Enable Deep Scan Analysis
            </>
          )}
        </button>

        {error && (
          <div className="animate-fade-in" style={{
            display: 'flex', alignItems: 'flex-start', gap: '12px',
            background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)',
            padding: '16px', borderRadius: 'var(--radius-sm)', color: '#fca5a5'
          }}>
            <AlertCircle size={20} style={{ flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '14px', lineHeight: '1.5' }}>{error}</div>
          </div>
        )}
      </div>

      <div style={{ marginTop: '32px' }}>
        <div style={{ 
          fontSize: '12px', letterSpacing: '2px', color: 'var(--text-muted)', 
          textTransform: 'uppercase', marginBottom: '16px', fontWeight: 600
        }}>
          Try a sample entry
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
          {SAMPLES.map((sample, i) => (
            <button key={i} onClick={() => setText(sample)} style={{
              textAlign: 'left', padding: '16px', background: 'rgba(255,255,255,0.03)',
              border: '1px solid var(--border-subtle)', borderRadius: 'var(--radius-sm)',
              fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6',
              transition: 'all 0.2s', cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.borderColor = 'var(--text-muted)';
              e.currentTarget.style.color = 'var(--text-primary)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.06)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.color = 'var(--text-secondary)';
              e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
            }}>
              "{sample}"
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
