import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

/**
 * Displays impact score, action verb detection, and metric indicators
 */
export default function BulletScoreCard({ analysis }) {
  if (!analysis) return null;

  const {
    score,
    tier,
    tierColor,
    hasStrongVerb,
    leadingStrongVerb,
    weakVerbFound,
    metricsDetected
  } = analysis;

  return (
    <div className="glass-panel" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
        <h3 style={{ fontSize: '1.15rem' }}>Impact Audit Scorecard</h3>
        <span
          className="badge-neon"
          style={{
            borderColor: tierColor,
            color: tierColor,
            fontSize: '0.82rem'
          }}
        >
          {tier} ({score}/100)
        </span>
      </div>

      {/* Progress Bar */}
      <div style={{ width: '100%', height: '8px', background: 'rgba(255,255,255,0.06)', borderRadius: '99px', overflow: 'hidden', marginBottom: '20px' }}>
        <div
          style={{
            width: `${score}%`,
            height: '100%',
            background: `linear-gradient(90deg, var(--violet) 0%, ${tierColor} 100%)`,
            borderRadius: '99px',
            transition: 'width 0.4s ease'
          }}
        />
      </div>

      {/* Heuristics Breakdown List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem' }}>
          {hasStrongVerb ? (
            <CheckCircle size={18} color="var(--emerald)" />
          ) : (
            <AlertCircle size={18} color="var(--rose)" />
          )}
          <span>
            Strong Action Verb: {hasStrongVerb ? <strong style={{ color: 'var(--emerald)' }}>{leadingStrongVerb || 'Detected'}</strong> : <span style={{ color: 'var(--rose)' }}>Missing strong power verb</span>}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem' }}>
          {metricsDetected.length > 0 ? (
            <CheckCircle size={18} color="var(--emerald)" />
          ) : (
            <AlertCircle size={18} color="var(--amber)" />
          )}
          <span>
            Quantifiable Metrics: {metricsDetected.length > 0 ? <strong style={{ color: 'var(--cyan)' }}>{metricsDetected.join(', ')}</strong> : <span style={{ color: 'var(--amber)' }}>No measurable %, $, or numbers</span>}
          </span>
        </div>

        {weakVerbFound && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.88rem', color: 'var(--rose)' }}>
            <AlertCircle size={18} color="var(--rose)" />
            <span>
              Weak/Passive Phrasing: <strong>"{weakVerbFound}"</strong> detected.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
