import React from 'react';

/**
 * Animated audio waveform visualizer for speech synthesis and speech-to-text recording
 */
export default function VoiceWaveform({ isListening, isSpeaking }) {
  if (!isListening && !isSpeaking) return null;

  return (
    <div
      style={{
        background: 'rgba(6, 182, 212, 0.08)',
        border: '1px solid rgba(6, 182, 212, 0.3)',
        borderRadius: '12px',
        padding: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px'
      }}
    >
      <span style={{ fontSize: '0.84rem', color: 'var(--cyan)', fontWeight: 600 }}>
        {isListening ? '🎙️ Listening & Transcribing Your Speech...' : '🔊 AI Audio Synthesizer Speaking...'}
      </span>
      <div className="waveform-container">
        <div className="waveform-bar" />
        <div className="waveform-bar" />
        <div className="waveform-bar" />
        <div className="waveform-bar" />
        <div className="waveform-bar" />
        <div className="waveform-bar" />
        <div className="waveform-bar" />
        <div className="waveform-bar" />
      </div>
    </div>
  );
}
