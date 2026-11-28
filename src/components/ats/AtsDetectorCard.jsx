import React from 'react';
import { ShieldCheck } from 'lucide-react';

/**
 * Displays detected ATS platform quirks and actionable optimization advice
 */
export default function AtsDetectorCard({ detection }) {
  if (!detection) return null;

  const { platform, confidence, reason } = detection;

  return (
    <div
      className="glass-panel"
      style={{
        padding: '20px 24px',
        borderLeft: `4px solid ${platform.color}`,
        background: 'rgba(15, 23, 42, 0.75)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <ShieldCheck size={20} color={platform.color} />
          <h3 style={{ fontSize: '1.1rem' }}>
            Detected ATS Platform: <span style={{ color: platform.color }}>{platform.name}</span>
          </h3>
          <span className="badge-neon" style={{ borderColor: platform.color, color: platform.color }}>
            {platform.badge}
          </span>
        </div>
        <span style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
          Confidence: {confidence}%
        </span>
      </div>

      <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '12px' }}>
        {reason}
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '14px' }}>
        {/* Parser Quirks */}
        <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '10px' }}>
          <strong style={{ fontSize: '0.82rem', color: 'var(--rose)', display: 'block', marginBottom: '6px' }}>
            ⚠️ Known Parser Quirks:
          </strong>
          <ul style={{ paddingLeft: '18px', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {platform.parserQuirks.map((q, idx) => (
              <li key={idx}>{q}</li>
            ))}
          </ul>
        </div>

        {/* Platform Recommendations */}
        <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '12px', borderRadius: '10px' }}>
          <strong style={{ fontSize: '0.82rem', color: 'var(--emerald)', display: 'block', marginBottom: '6px' }}>
            💡 Recommendations:
          </strong>
          <ul style={{ paddingLeft: '18px', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {platform.recommendations.map((r, idx) => (
              <li key={idx}>{r}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
