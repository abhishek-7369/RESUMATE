import React from 'react';

/**
 * Circular Match Score Gauge with Sub-scores breakdown
 */
export default function ScoreGauge({ 
  overallScore = 0, 
  hardScore = 0, 
  softScore = 0, 
  formatScore = 0,
  jobTitle = '',
  companyName = ''
}) {
  const getScoreColor = (score) => {
    if (score >= 75) return 'var(--emerald)';
    if (score >= 50) return 'var(--cyan)';
    return 'var(--rose)';
  };

  const scoreColor = getScoreColor(overallScore);

  return (
    <div
      className="glass-panel-elevated"
      style={{
        padding: '24px 28px',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px',
        alignItems: 'center'
      }}
    >
      {/* Circular Match Dial */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
        <div
          style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            background: `conic-gradient(${scoreColor} ${overallScore * 3.6}deg, rgba(255, 255, 255, 0.08) 0deg)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: `0 0 20px ${scoreColor}40`
          }}
        >
          <div
            style={{
              width: '74px',
              height: '74px',
              borderRadius: '50%',
              background: '#0b1329',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <span style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'var(--font-display)', lineHeight: 1 }}>
              {overallScore}%
            </span>
            <span style={{ fontSize: '0.6rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>
              Match
            </span>
          </div>
        </div>

        <div>
          <h3 style={{ fontSize: '1.25rem', marginBottom: '2px' }}>
            {overallScore >= 75 ? '🔥 High ATS Match' : (overallScore >= 50 ? '⚡ Good Baseline' : '⚠️ Low Match Score')}
          </h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Target: <strong>{jobTitle || 'Role'}</strong> at <strong>{companyName || 'Company'}</strong>
          </p>
        </div>
      </div>

      {/* Subscores Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px' }}>
        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--cyan)' }}>
            {hardScore}%
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Hard Skills</div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--violet)' }}>
            {softScore}%
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Soft Skills</div>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '12px', borderRadius: '10px', textAlign: 'center' }}>
          <div style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--emerald)' }}>
            {formatScore}%
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Formatting</div>
        </div>
      </div>
    </div>
  );
}
