import React, { useState } from 'react';
import { Mail, RefreshCw, Wand2 } from 'lucide-react';
import { generateCoverLetter } from '../services/coverLetterEngine';
import { useAuth } from '../context/AuthContext';

// Sub-components
import ToneSelector from './coverletter/ToneSelector';
import CoverLetterPreview from './coverletter/CoverLetterPreview';

export default function CoverLetterView() {
  const { user } = useAuth();

  const [candidateName, setCandidateName] = useState(user?.name || 'Alex Rivera');
  const [candidateEmail, setCandidateEmail] = useState(user?.email || 'alex.rivera@devmail.io');
  const [candidatePhone, setCandidatePhone] = useState('(555) 382-9910');
  const [jobTitle, setJobTitle] = useState('Senior Full Stack Engineer');
  const [companyName, setCompanyName] = useState('CloudScale AI');
  const [jobDescription, setJobDescription] = useState('We need a Senior Full Stack Engineer experienced in React, Next.js, TypeScript, PostgreSQL, and high-performance microservices.');
  const [selectedTone, setSelectedTone] = useState('professional');

  const [generatedLetter, setGeneratedLetter] = useState(() =>
    generateCoverLetter({
      candidateName: user?.name || 'Alex Rivera',
      candidateEmail: user?.email || 'alex.rivera@devmail.io',
      candidatePhone: '(555) 382-9910',
      jobTitle: 'Senior Full Stack Engineer',
      companyName: 'CloudScale AI',
      jobDescription: 'React, Next.js, TypeScript, PostgreSQL, and microservices.',
      tone: 'professional'
    })
  );

  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      const result = generateCoverLetter({
        candidateName,
        candidateEmail,
        candidatePhone,
        jobTitle,
        companyName,
        jobDescription,
        tone: selectedTone
      });
      setGeneratedLetter(result);
      setIsGenerating(false);
    }, 400);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span className="badge-neon badge-pink">
            <Mail size={13} /> AI Cover Letter Engine
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            High-Impact Personalized Narratives
          </span>
        </div>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>
          AI Cover Letter Generator
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '680px' }}>
          Generate tailored cover letters tailored to your target company and job description across multiple customizable tones.
        </p>
      </div>

      {/* Main Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(320px, 440px) 1fr',
          gap: '24px',
          alignItems: 'start'
        }}
      >
        {/* Left Column: Form & Tone Settings */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '1.15rem' }}>Personalization Parameters</h3>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Candidate Name</label>
              <input
                type="text"
                className="input-glass"
                value={candidateName}
                onChange={(e) => setCandidateName(e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Phone Number</label>
              <input
                type="text"
                className="input-glass"
                value={candidatePhone}
                onChange={(e) => setCandidatePhone(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Email Address</label>
            <input
              type="email"
              className="input-glass"
              value={candidateEmail}
              onChange={(e) => setCandidateEmail(e.target.value)}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Target Company</label>
              <input
                type="text"
                className="input-glass"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
              />
            </div>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Target Job Title</label>
              <input
                type="text"
                className="input-glass"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>Key Job Skills / Requirements</label>
            <textarea
              className="textarea-glass"
              rows={3}
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="e.g. React, Next.js, high-throughput microservices..."
            />
          </div>

          {/* Sub-component: Tone Selector */}
          <ToneSelector
            selectedTone={selectedTone}
            onSelectTone={setSelectedTone}
          />

          <button
            type="button"
            onClick={handleGenerate}
            disabled={isGenerating}
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '8px' }}
          >
            {isGenerating ? <RefreshCw size={16} className="animate-spin" /> : <Wand2 size={16} />}
            <span>{isGenerating ? 'Generating Letter...' : 'Regenerate Cover Letter'}</span>
          </button>
        </div>

        {/* Right Column: Sub-component Live Letter Preview & Actions */}
        <CoverLetterPreview
          generatedLetter={generatedLetter}
          companyName={companyName}
        />
      </div>
    </div>
  );
}
