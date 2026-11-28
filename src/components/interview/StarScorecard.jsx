import React from 'react';
import { CheckCircle, AlertCircle } from 'lucide-react';

/**
 * 4-Pillar STAR Rubric Scorecard sub-component
 */
export default function StarScorecard({ evaluation }) {
  if (!evaluation) return null;

  const { overallScore, starBreakdown, strengths, growthAreas } = evaluation;

  return (
    <div
      className="glass-panel"
      style={{
        padding: '24px',
        borderLeft: '4px solid var(--emerald)',
        background: 'rgba(15, 23, 42, 0.85)',
        display: 'flex',
        flexDirection: 'column',
        gap: '20px'
      }}
    >
      {/* Header Score */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '2px' }}>STAR Framework Evaluation</h3>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Automated NLP rubric analysis against role-specific behavioral benchmarks
          </p>
        </div>

        <div
          style={{
            background: 'rgba(16, 185, 129, 0.15)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            borderRadius: '12px',
            padding: '8px 20px',
            textAlign: 'center'
          }}
        >
          <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--emerald)', fontFamily: 'var(--font-display)' }}>
            {overallScore}/100
          </div>
          <div style={{ fontSize: '0.68rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Overall Rating</div>
        </div>
      </div>

      {/* 4-Pillar STAR Breakdown */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '12px' }}>
        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <strong style={{ fontSize: '0.86rem', color: 'var(--cyan)' }}>S — Situation</strong>
            <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{starBreakdown.situation.score}%</span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{starBreakdown.situation.feedback}</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <strong style={{ fontSize: '0.86rem', color: 'var(--violet)' }}>T — Task</strong>
            <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{starBreakdown.task.score}%</span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{starBreakdown.task.feedback}</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <strong style={{ fontSize: '0.86rem', color: 'var(--pink)' }}>A — Action</strong>
            <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{starBreakdown.action.score}%</span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{starBreakdown.action.feedback}</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,0.03)', padding: '14px', borderRadius: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
            <strong style={{ fontSize: '0.86rem', color: 'var(--emerald)' }}>R — Result</strong>
            <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>{starBreakdown.result.score}%</span>
          </div>
          <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{starBreakdown.result.feedback}</p>
        </div>
      </div>

      {/* Strengths & Growth Areas */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
        <div style={{ background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '14px', borderRadius: '10px' }}>
          <strong style={{ color: 'var(--emerald)', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <CheckCircle size={15} /> Identified Strengths:
          </strong>
          <ul style={{ paddingLeft: '18px', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {strengths.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>

        <div style={{ background: 'rgba(245, 158, 11, 0.05)', border: '1px solid rgba(245, 158, 11, 0.2)', padding: '14px', borderRadius: '10px' }}>
          <strong style={{ color: 'var(--amber)', fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '8px' }}>
            <AlertCircle size={15} /> Targeted Improvements:
          </strong>
          <ul style={{ paddingLeft: '18px', fontSize: '0.8rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {growthAreas.map((g, i) => (
              <li key={i}>{g}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
