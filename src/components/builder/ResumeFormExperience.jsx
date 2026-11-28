import React from 'react';
import { Plus, Trash2 } from 'lucide-react';

/**
 * Work experience list manager sub-component
 */
export default function ResumeFormExperience({ experiences, setResumeData }) {
  const handleAddExperience = () => {
    const newExp = {
      id: 'exp_' + Date.now(),
      role: 'Senior Software Engineer',
      company: 'Tech Corp',
      location: 'Remote',
      period: '2022 - Present',
      bullets: ['Architected scalable microservices and improved API response times by 35%.']
    };
    setResumeData(prev => ({ ...prev, experiences: [...prev.experiences, newExp] }));
  };

  const handleRemoveExperience = (id) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.filter(e => e.id !== id)
    }));
  };

  const handleAddBullet = (expId) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.map(e => {
        if (e.id === expId) {
          return { ...e, bullets: [...e.bullets, 'Engineered new feature delivering measurable 25% efficiency gains.'] };
        }
        return e;
      })
    }));
  };

  const handleUpdateBullet = (expId, bulletIdx, val) => {
    setResumeData(prev => ({
      ...prev,
      experiences: prev.experiences.map(e => {
        if (e.id === expId) {
          const newBullets = [...e.bullets];
          newBullets[bulletIdx] = val;
          return { ...e, bullets: newBullets };
        }
        return e;
      })
    }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>Work Roles ({experiences.length})</span>
        <button
          type="button"
          onClick={handleAddExperience}
          className="btn btn-glass btn-sm"
          style={{ gap: '4px' }}
        >
          <Plus size={14} /> <span>Add Position</span>
        </button>
      </div>

      {experiences.map((exp) => (
        <div
          key={exp.id}
          style={{
            background: 'rgba(255, 255, 255, 0.03)',
            border: '1px solid var(--glass-border)',
            borderRadius: '10px',
            padding: '12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <input
              type="text"
              className="input-glass"
              value={exp.role}
              placeholder="Role Title"
              onChange={(e) => {
                const val = e.target.value;
                setResumeData(prev => ({
                  ...prev,
                  experiences: prev.experiences.map(x => x.id === exp.id ? { ...x, role: val } : x)
                }));
              }}
              style={{ fontWeight: 600 }}
            />
            <button
              type="button"
              onClick={() => handleRemoveExperience(exp.id)}
              style={{ background: 'none', border: 'none', color: 'var(--rose)', cursor: 'pointer', padding: '4px' }}
            >
              <Trash2 size={16} />
            </button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <input
              type="text"
              className="input-glass"
              value={exp.company}
              placeholder="Company"
              onChange={(e) => {
                const val = e.target.value;
                setResumeData(prev => ({
                  ...prev,
                  experiences: prev.experiences.map(x => x.id === exp.id ? { ...x, company: val } : x)
                }));
              }}
            />
            <input
              type="text"
              className="input-glass"
              value={exp.period}
              placeholder="e.g. 2021 - Present"
              onChange={(e) => {
                const val = e.target.value;
                setResumeData(prev => ({
                  ...prev,
                  experiences: prev.experiences.map(x => x.id === exp.id ? { ...x, period: val } : x)
                }));
              }}
            />
          </div>

          {/* Bullets */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '6px' }}>
            <span style={{ fontSize: '0.74rem', color: 'var(--text-muted)' }}>Bullets:</span>
            {exp.bullets.map((b, bIdx) => (
              <textarea
                key={bIdx}
                className="textarea-glass"
                rows={2}
                value={b}
                onChange={(e) => handleUpdateBullet(exp.id, bIdx, e.target.value)}
                style={{ fontSize: '0.82rem' }}
              />
            ))}
            <button
              type="button"
              onClick={() => handleAddBullet(exp.id)}
              className="btn btn-glass btn-sm"
              style={{ alignSelf: 'flex-start', fontSize: '0.74rem' }}
            >
              + Add Bullet
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
