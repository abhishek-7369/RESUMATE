import React from 'react';
import { Zap } from 'lucide-react';
import { SAMPLE_PRESETS } from '../../services/sampleData';

/**
 * Reusable 1-Click Preset Demo Selector
 */
export default function PresetSelector({ selectedId, onSelectPreset }) {
  return (
    <div
      className="glass-panel"
      style={{
        padding: '12px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Zap size={16} color="var(--cyan)" />
        <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--cyan)' }}>
          1-Click Demo Profiles:
        </span>
      </div>

      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {SAMPLE_PRESETS.map((preset) => {
          const isSelected = selectedId === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => onSelectPreset(preset)}
              className={`btn btn-sm ${isSelected ? 'btn-primary' : 'btn-glass'}`}
              style={{ fontSize: '0.8rem', padding: '6px 12px' }}
            >
              <span>{preset.title}</span>
              <span style={{ fontSize: '0.7rem', opacity: 0.85 }}>({preset.badge})</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
