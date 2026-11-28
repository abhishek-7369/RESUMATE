import React from 'react';
import { CheckCircle, AlertTriangle } from 'lucide-react';

/**
 * Searchability & Structural Formatting checklist items
 */
export default function FormattingAuditList({ searchability }) {
  if (!searchability) return null;

  const { passedCount, totalCount, checks } = searchability;

  return (
    <div className="glass-panel" style={{ padding: '24px' }}>
      <h3 style={{ fontSize: '1.15rem', marginBottom: '4px' }}>
        Searchability & Structural Formatting Audit
      </h3>
      <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
        Passing score: {passedCount} / {totalCount} automated checks
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '12px' }}>
        {checks.map((check) => {
          const isPass = check.status === 'pass';
          return (
            <div
              key={check.id}
              style={{
                background: 'rgba(255, 255, 255, 0.03)',
                border: `1px solid ${isPass ? 'rgba(16, 185, 129, 0.25)' : 'rgba(245, 158, 11, 0.25)'}`,
                borderRadius: '10px',
                padding: '14px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                {isPass ? (
                  <CheckCircle size={16} color="var(--emerald)" />
                ) : (
                  <AlertTriangle size={16} color="var(--amber)" />
                )}
                <strong style={{ fontSize: '0.88rem' }}>{check.title}</strong>
              </div>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', paddingLeft: '24px' }}>
                {check.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
