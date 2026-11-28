import React, { useState } from 'react';
import { CheckCircle, XCircle } from 'lucide-react';

/**
 * Filterable matched and missing skills pill cloud
 */
export default function SkillsGapBadges({ hardSkills, softSkills }) {
  const [filterTab, setFilterTab] = useState('all'); // 'all', 'missing', 'matched'

  const missingList = hardSkills?.missing || [];
  const matchedList = hardSkills?.matched || [];
  const totalCount = hardSkills?.totalCount || 0;

  return (
    <div className="glass-panel" style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
        <div>
          <h3 style={{ fontSize: '1.15rem' }}>Technical Hard Skills Gap Analysis</h3>
          <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Comparing skills in Job Description against presence in your resume
          </p>
        </div>

        {/* Filter Tabs */}
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            onClick={() => setFilterTab('all')}
            className={`btn btn-sm ${filterTab === 'all' ? 'btn-primary' : 'btn-glass'}`}
          >
            All ({totalCount})
          </button>
          <button
            type="button"
            onClick={() => setFilterTab('missing')}
            className={`btn btn-sm ${filterTab === 'missing' ? 'btn-primary' : 'btn-glass'}`}
          >
            Missing ({missingList.length})
          </button>
          <button
            type="button"
            onClick={() => setFilterTab('matched')}
            className={`btn btn-sm ${filterTab === 'matched' ? 'btn-primary' : 'btn-glass'}`}
          >
            Matched ({matchedList.length})
          </button>
        </div>
      </div>

      {/* Badges Cloud */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
        {(filterTab === 'all' || filterTab === 'missing') &&
          missingList.map((item, i) => (
            <div
              key={'missing_' + i}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(244, 63, 94, 0.1)',
                border: '1px solid rgba(244, 63, 94, 0.4)',
                borderRadius: '8px',
                padding: '6px 12px',
                fontSize: '0.84rem',
                color: '#fda4af'
              }}
            >
              <XCircle size={14} color="var(--rose)" />
              <span>{item.skill}</span>
              <span style={{ fontSize: '0.7rem', background: 'rgba(244, 63, 94, 0.2)', padding: '1px 6px', borderRadius: '99px' }}>
                Missing
              </span>
            </div>
          ))}

        {(filterTab === 'all' || filterTab === 'matched') &&
          matchedList.map((item, i) => (
            <div
              key={'matched_' + i}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                background: 'rgba(16, 185, 129, 0.1)',
                border: '1px solid rgba(16, 185, 129, 0.4)',
                borderRadius: '8px',
                padding: '6px 12px',
                fontSize: '0.84rem',
                color: '#6ee7b7'
              }}
            >
              <CheckCircle size={14} color="var(--emerald)" />
              <span>{item.skill}</span>
              <span style={{ fontSize: '0.7rem', background: 'rgba(16, 185, 129, 0.2)', padding: '1px 6px', borderRadius: '99px' }}>
                {item.resumeCount}x matched
              </span>
            </div>
          ))}
      </div>
    </div>
  );
}
