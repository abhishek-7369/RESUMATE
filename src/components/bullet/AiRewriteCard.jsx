import React from 'react';
import { Copy, Check } from 'lucide-react';

/**
 * Reusable card for each AI generated bullet rewrite option
 */
export default function AiRewriteCard({ rewrite, isCopied, onCopy }) {
  return (
    <div
      className="glass-panel"
      style={{
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        borderLeft: '4px solid var(--violet)',
        background: 'rgba(15, 23, 42, 0.75)'
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.88rem', fontWeight: 700, color: 'var(--cyan)' }}>
          {rewrite.label}
        </span>
        <button
          type="button"
          onClick={() => onCopy(rewrite.text, rewrite.id)}
          className="btn btn-glass btn-sm"
          style={{ gap: '6px' }}
        >
          {isCopied ? <Check size={14} color="var(--emerald)" /> : <Copy size={14} />}
          <span>{isCopied ? 'Copied!' : 'Copy'}</span>
        </button>
      </div>

      <p style={{ fontSize: '0.94rem', color: 'var(--text-main)', lineHeight: 1.6 }}>
        • {rewrite.text}
      </p>

      <p style={{ fontSize: '0.78rem', color: 'var(--text-dim)' }}>
        {rewrite.description}
      </p>
    </div>
  );
}
