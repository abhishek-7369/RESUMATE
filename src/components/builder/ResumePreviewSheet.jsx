import React from 'react';

/**
 * Printable live resume preview sheet supporting Modern, Minimal, and Executive themes
 */
export default function ResumePreviewSheet({ resumeData, activeTemplate = 'modern' }) {
  return (
    <div
      className="resume-sheet"
      style={{
        background: '#ffffff',
        color: '#0f172a',
        padding: '36px 44px',
        borderRadius: '12px',
        boxShadow: '0 12px 36px rgba(0, 0, 0, 0.4)',
        fontFamily: 'Inter, sans-serif',
        minHeight: '750px',
        lineHeight: 1.5
      }}
    >
      {/* Header */}
      <div style={{ borderBottom: activeTemplate === 'executive' ? '2px solid #0f172a' : '1px solid #cbd5e1', paddingBottom: '14px', marginBottom: '16px' }}>
        <h1 style={{ fontSize: '1.8rem', color: '#0f172a', fontWeight: 800, margin: 0 }}>
          {resumeData.fullName}
        </h1>
        <div style={{ fontSize: '1rem', fontWeight: 600, color: activeTemplate === 'modern' ? '#0284c7' : '#334155', marginTop: '2px' }}>
          {resumeData.title}
        </div>
        <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '6px', display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
          <span>{resumeData.location}</span>
          <span>•</span>
          <span>{resumeData.phone}</span>
          <span>•</span>
          <span>{resumeData.email}</span>
          <span>•</span>
          <span>{resumeData.linkedin}</span>
        </div>
      </div>

      {/* Summary */}
      {resumeData.summary && (
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '0.86rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: activeTemplate === 'modern' ? '#0284c7' : '#0f172a', fontWeight: 700, marginBottom: '6px' }}>
            Professional Summary
          </h3>
          <p style={{ fontSize: '0.84rem', color: '#334155', lineHeight: 1.55 }}>
            {resumeData.summary}
          </p>
        </div>
      )}

      {/* Experience */}
      <div style={{ marginBottom: '16px' }}>
        <h3 style={{ fontSize: '0.86rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: activeTemplate === 'modern' ? '#0284c7' : '#0f172a', fontWeight: 700, marginBottom: '10px' }}>
          Work Experience
        </h3>

        {resumeData.experiences.map((exp) => (
          <div key={exp.id} style={{ marginBottom: '14px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 700, color: '#0f172a' }}>
                {exp.role} <span style={{ fontWeight: 400, color: '#64748b' }}>| {exp.company}</span>
              </span>
              <span style={{ fontSize: '0.78rem', color: '#64748b' }}>{exp.period}</span>
            </div>

            <ul style={{ paddingLeft: '18px', marginTop: '6px', fontSize: '0.82rem', color: '#334155' }}>
              {exp.bullets.map((b, bIdx) => (
                <li key={bIdx} style={{ marginBottom: '4px' }}>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Technical Skills */}
      {resumeData.skills && (
        <div style={{ marginBottom: '16px' }}>
          <h3 style={{ fontSize: '0.86rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: activeTemplate === 'modern' ? '#0284c7' : '#0f172a', fontWeight: 700, marginBottom: '6px' }}>
            Technical Skills
          </h3>
          <p style={{ fontSize: '0.82rem', color: '#334155' }}>
            {resumeData.skills}
          </p>
        </div>
      )}

      {/* Education */}
      {resumeData.education && resumeData.education.length > 0 && (
        <div>
          <h3 style={{ fontSize: '0.86rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: activeTemplate === 'modern' ? '#0284c7' : '#0f172a', fontWeight: 700, marginBottom: '6px' }}>
            Education
          </h3>
          {resumeData.education.map((edu) => (
            <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem' }}>
              <span style={{ fontWeight: 600 }}>{edu.degree} — {edu.school}</span>
              <span style={{ color: '#64748b' }}>{edu.period}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
