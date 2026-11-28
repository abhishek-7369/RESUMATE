import React from 'react';
import { Clock, Play } from 'lucide-react';

/**
 * 20-second Rapid-Fire Blitz countdown timer sub-component
 */
export default function RapidTimer({ 
  timeLeft, 
  isTimerRunning, 
  onStartRapidFire 
}) {
  return (
    <div
      style={{
        background: 'rgba(236, 72, 153, 0.1)',
        border: '1px solid rgba(236, 72, 153, 0.4)',
        borderRadius: '12px',
        padding: '16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        <Clock size={20} color="var(--pink)" />
        <div>
          <strong style={{ fontSize: '0.94rem' }}>Rapid-Fire Blitz Countdown:</strong>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'block' }}>
            Provide your answer before the 20s blitz timer runs out!
          </span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        <span style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'var(--font-display)', color: timeLeft <= 5 ? 'var(--rose)' : 'var(--pink)' }}>
          {timeLeft}s
        </span>

        {!isTimerRunning && (
          <button
            type="button"
            onClick={onStartRapidFire}
            className="btn btn-violet btn-sm"
          >
            <Play size={14} /> <span>Start Timer</span>
          </button>
        )}
      </div>
    </div>
  );
}
