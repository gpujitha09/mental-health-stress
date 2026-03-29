import React, { useEffect, useState } from 'react';
import { ArrowLeft, BrainCircuit, Activity, Heart, ShieldAlert, Sparkles, CheckCircle2 } from 'lucide-react';

const riskColors = {
  Low: { bg: 'rgba(16, 185, 129, 0.1)', border: 'rgba(16, 185, 129, 0.3)', text: 'var(--accent-green)', icon: CheckCircle2 },
  Moderate: { bg: 'rgba(245, 158, 11, 0.1)', border: 'rgba(245, 158, 11, 0.3)', text: 'var(--accent-orange)', icon: Activity },
  High: { bg: 'rgba(239, 68, 68, 0.1)', border: 'rgba(239, 68, 68, 0.3)', text: 'var(--accent-red)', icon: ShieldAlert },
  Critical: { bg: 'rgba(225, 29, 72, 0.15)', border: 'rgba(225, 29, 72, 0.4)', text: '#f43f5e', icon: ShieldAlert }
};

const emotionEmojis = {
  joy: "🌟", sadness: "💧", anxiety: "⚡", anger: "🔥",
  fear: "🌊", calm: "🍃", hope: "☀️", grief: "🌑",
  exhaustion: "🌫️", loneliness: "🌙", overwhelm: "🌀", neutral: "⬜"
};

function AnimatedBar({ value, color }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 100);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div style={{ height: '6px', background: 'rgba(255,255,255,0.05)', borderRadius: '100px', overflow: 'hidden' }}>
      <div style={{ 
        height: '100%', width: `${width}%`, 
        background: color, borderRadius: '100px',
        transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)',
        boxShadow: `0 0 12px ${color}88`
      }} />
    </div>
  );
}

export default function ResultsDashboard({ result, onReset }) {
  if (!result) return null;

  const risk = riskColors[result.riskLevel] || riskColors.Low;
  const RiskIcon = risk.icon;
  const primaryEmotionLower = (result.primaryEmotion || '').toLowerCase();
  const emoji = emotionEmojis[primaryEmotionLower] || "💭";

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Top action bar */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <button onClick={onReset} className="btn-secondary" style={{ padding: '8px 16px' }}>
          <ArrowLeft size={16} /> New Analysis
        </button>
      </div>

      {/* Main Stats Header */}
      <div className="glass-panel" style={{ 
        padding: '32px', background: risk.bg, borderColor: risk.border,
        display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px'
      }}>
        {/* Risk Level */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: risk.text, marginBottom: '8px' }}>
            <RiskIcon size={18} />
            <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
              Risk Level
            </span>
          </div>
          <div style={{ fontSize: '36px', fontWeight: 700, fontFamily: 'var(--font-display)', color: '#fff' }}>
            {result.riskLevel}
          </div>
        </div>

        {/* Primary Emotion */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            <Heart size={18} />
            <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
              Primary Emotion
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '32px' }}>{emoji}</span>
            <span style={{ fontSize: '24px', fontWeight: 600, color: '#fff', textTransform: 'capitalize' }}>
              {result.primaryEmotion}
            </span>
          </div>
        </div>

        {/* Sentiment */}
        <div>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', marginBottom: '8px' }}>
            <BrainCircuit size={18} />
            <span style={{ fontSize: '12px', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
              Overall Sentiment
            </span>
          </div>
          <div style={{ fontSize: '24px', fontWeight: 600, color: '#fff' }}>
            {result.sentiment}
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
        
        {/* Left Column: Metrics & Indicators */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', color: '#fff', marginBottom: '24px' }}>Metrics Dashboard</h3>
            
            <div style={{ marginBottom: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>Stress Score</span>
                <span style={{ fontSize: '13px', color: '#fff', fontWeight: 600 }}>{result.stressScore}/100</span>
              </div>
              <AnimatedBar value={result.stressScore} color="var(--accent-orange)" />
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)', fontWeight: 500 }}>Emotion Intensity</span>
                <span style={{ fontSize: '13px', color: '#fff', fontWeight: 600 }}>{result.emotionIntensity}/100</span>
              </div>
              <AnimatedBar value={result.emotionIntensity} color="var(--accent-purple)" />
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', color: '#fff', marginBottom: '16px' }}>Detected Indicators</h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {result.indicators?.map((ind, i) => (
                <div key={i} style={{ 
                  background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-focus)',
                  padding: '6px 14px', borderRadius: '100px', fontSize: '13px', color: 'var(--text-primary)'
                }}>
                  {ind}
                </div>
              ))}
            </div>
          </div>
          
        </div>

        {/* Right Column: Insights & Strategies */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', color: '#fff', marginBottom: '16px' }}>Clinical Summary</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', lineHeight: '1.7', marginBottom: '24px' }}>
              {result.summary}
            </p>
            
            <div style={{ 
              background: 'linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.1))',
              border: '1px solid rgba(139, 92, 246, 0.2)', padding: '16px 20px', borderRadius: 'var(--radius-md)',
              display: 'flex', alignItems: 'flex-start', gap: '12px'
            }}>
              <Sparkles size={20} color="var(--accent-purple)" style={{ flexShrink: 0, marginTop: '2px' }} />
              <div style={{ color: '#fff', fontSize: '14px', fontStyle: 'italic', fontWeight: 500 }}>
                "{result.affirmation}"
              </div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '24px' }}>
            <h3 style={{ fontSize: '16px', color: '#fff', marginBottom: '16px' }}>Recommended Coping Strategies</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {result.copingStrategies?.map((strategy, i) => (
                <div key={i} style={{ display: 'flex', gap: '16px', alignItems: 'flex-start' }}>
                  <div style={{ 
                    width: '24px', height: '24px', borderRadius: '50%', background: 'var(--bg-secondary)',
                    border: '1px solid var(--border-subtle)', display: 'flex', alignItems: 'center', 
                    justifyContent: 'center', fontSize: '12px', color: 'var(--accent-blue)', flexShrink: 0,
                    fontWeight: 600
                  }}>
                    {i + 1}
                  </div>
                  <span style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    {strategy}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
