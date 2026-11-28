import React, { useState } from 'react';
import { Target, Sparkles, Zap } from 'lucide-react';
import { analyzeBullet } from '../services/bulletImpactEngine';

// Sub-components
import BulletScoreCard from './bullet/BulletScoreCard';
import AiRewriteCard from './bullet/AiRewriteCard';

const SAMPLE_BULLETS = [
  'Responsible for making websites faster and helped with the database.',
  'Worked on the payment system and assisted junior developers.',
  'Spearheaded migration to Next.js and Go microservices, improving PageSpeed by 62% and saving $140,000 in compute costs.',
  'Helped product team with user interviews and managed sprint backlogs.'
];

export default function BulletScorerView() {
  const [inputText, setInputText] = useState(SAMPLE_BULLETS[0]);
  const [copiedId, setCopiedId] = useState(null);

  const analysis = analyzeBullet(inputText);

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span className="badge-neon badge-violet">
            <Target size={13} /> AI Bullet Optimizer
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Google X-Y-Z Formula & Metric Quantification
          </span>
        </div>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>
          Bullet-Point Impact Scorer & AI Fixer
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '680px' }}>
          Transform weak, passive job descriptions into high-converting, metric-driven achievements using action verbs and quantified ROI.
        </p>
      </div>

      {/* Preset Quick Bullets */}
      <div
        className="glass-panel"
        style={{
          padding: '14px 20px',
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          flexWrap: 'wrap'
        }}
      >
        <span style={{ fontSize: '0.84rem', color: 'var(--violet)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Zap size={15} /> Try Sample Bullets:
        </span>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          {SAMPLE_BULLETS.map((bullet, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setInputText(bullet)}
              className="btn btn-glass btn-sm"
              style={{ fontSize: '0.78rem' }}
            >
              Sample #{idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Main Analyzer Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '24px'
        }}
      >
        {/* Left Column: Input and Live Analysis Scorecard */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel" style={{ padding: '24px' }}>
            <label style={{ display: 'block', fontSize: '0.9rem', fontWeight: 600, marginBottom: '8px' }}>
              Enter or Paste Resume Bullet Point:
            </label>
            <textarea
              className="textarea-glass"
              rows={4}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g. Led redesign of core checkout flow..."
              style={{ fontSize: '0.95rem', lineHeight: 1.6 }}
            />
          </div>

          {/* Sub-component: Scorecard */}
          <BulletScoreCard analysis={analysis} />
        </div>

        {/* Right Column: 3 AI-Enhanced Variations */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} color="var(--cyan)" />
            <h3 style={{ fontSize: '1.2rem' }}>3 AI-Generated High-Impact Variations</h3>
          </div>

          {analysis?.aiRewrites.map((rewrite) => (
            <AiRewriteCard
              key={rewrite.id}
              rewrite={rewrite}
              isCopied={copiedId === rewrite.id}
              onCopy={handleCopy}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
