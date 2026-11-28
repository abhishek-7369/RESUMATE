import React from 'react';
import { COVER_LETTER_TONES } from '../../services/coverLetterEngine';

/**
 * Tone selection card pills sub-component
 */
export default function ToneSelector({ selectedTone, onSelectTone }) {
  return (
    <div>
      <label style={{ fontSize: '0.84rem', fontWeight: 600, display: 'block', marginBottom: '8px' }}>
        Select Voice & Tone:
      </label>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {COVER_LETTER_TONES.map(tone => (
          <div
            key={tone.id}
            onClick={() => onSelectTone(tone.id)}
            style={{
              padding: '10px 14px',
              borderRadius: '10px',
              cursor: 'pointer',
              background: selectedTone === tone.id ? 'rgba(236, 72, 153, 0.15)' : 'rgba(255, 255, 255, 0.03)',
              border: `1px solid ${selectedTone === tone.id ? 'var(--pink)' : 'var(--glass-border)'}`,
              transition: 'all 0.2s ease'
            }}
          >
            <div style={{ fontSize: '0.86rem', fontWeight: 600, color: selectedTone === tone.id ? 'var(--pink)' : 'var(--text-main)' }}>
              {tone.label}
            </div>
            <div style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>
              {tone.desc}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
