import React from 'react';

/**
 * Contact Information form sub-component
 */
export default function ResumeFormContact({ resumeData, setResumeData }) {
  const handleChange = (field, value) => {
    setResumeData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
      <div>
        <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Full Name</label>
        <input
          type="text"
          className="input-glass"
          value={resumeData.fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
        />
      </div>

      <div>
        <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Professional Title</label>
        <input
          type="text"
          className="input-glass"
          value={resumeData.title}
          onChange={(e) => handleChange('title', e.target.value)}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <div>
          <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Email</label>
          <input
            type="email"
            className="input-glass"
            value={resumeData.email}
            onChange={(e) => handleChange('email', e.target.value)}
          />
        </div>
        <div>
          <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Phone</label>
          <input
            type="text"
            className="input-glass"
            value={resumeData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
          />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        <div>
          <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Location</label>
          <input
            type="text"
            className="input-glass"
            value={resumeData.location}
            onChange={(e) => handleChange('location', e.target.value)}
          />
        </div>
        <div>
          <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>LinkedIn</label>
          <input
            type="text"
            className="input-glass"
            value={resumeData.linkedin}
            onChange={(e) => handleChange('linkedin', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
