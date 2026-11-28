import React, { useState } from 'react';
import { Copy, Check, Download } from 'lucide-react';

/**
 * Letter preview container with copy and download actions
 */
export default function CoverLetterPreview({ generatedLetter, companyName }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!generatedLetter) return;
    navigator.clipboard.writeText(generatedLetter.fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    if (!generatedLetter) return;
    const element = document.createElement('a');
    const file = new Blob([generatedLetter.fullText], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `${(companyName || 'Target_Company').replace(/\s+/g, '_')}_Cover_Letter.txt`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (!generatedLetter) return null;

  return (
    <div className="glass-panel" style={{ padding: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <span className="badge-neon badge-pink">
          AI Tailored Letter Preview
        </span>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            type="button"
            onClick={handleCopy}
            className="btn btn-glass btn-sm"
            style={{ gap: '6px' }}
          >
            {copied ? <Check size={14} color="var(--emerald)" /> : <Copy size={14} />}
            <span>{copied ? 'Copied!' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            className="btn btn-glass btn-sm"
            style={{ gap: '6px' }}
          >
            <Download size={14} />
            <span>Download .txt</span>
          </button>
        </div>
      </div>

      {/* Letter Document Box */}
      <div
        style={{
          background: 'rgba(6, 10, 18, 0.65)',
          border: '1px solid var(--glass-border)',
          borderRadius: '12px',
          padding: '28px 32px',
          fontFamily: 'var(--font-sans)',
          fontSize: '0.92rem',
          lineHeight: 1.7,
          color: 'var(--text-secondary)'
        }}
      >
        <div style={{ whiteSpace: 'pre-line', color: 'var(--text-main)', marginBottom: '16px' }}>
          <strong>{generatedLetter.candidateHeader}</strong>
        </div>

        <div style={{ color: 'var(--text-dim)', marginBottom: '16px', fontSize: '0.84rem' }}>
          {generatedLetter.dateStr}
        </div>

        <div style={{ color: 'var(--text-muted)', marginBottom: '18px', whiteSpace: 'pre-line' }}>
          {generatedLetter.recipientHeader}
        </div>

        <div style={{ color: 'var(--text-main)', fontWeight: 600, marginBottom: '14px' }}>
          {generatedLetter.greeting}
        </div>

        {generatedLetter.paragraphs.map((p, idx) => (
          <p key={idx} style={{ marginBottom: '14px' }}>
            {p}
          </p>
        ))}

        <div style={{ marginTop: '24px' }}>
          <div>{generatedLetter.signoff}</div>
          <strong style={{ color: 'var(--text-main)', display: 'block', marginTop: '4px' }}>
            {generatedLetter.signature}
          </strong>
        </div>
      </div>
    </div>
  );
}
