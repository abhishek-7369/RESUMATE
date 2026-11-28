import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Printer, 
  Zap
} from 'lucide-react';
import { runAtsScan } from '../services/atsEngine';
import { useAuth } from '../context/AuthContext';

// Sub-components
import ResumeFormContact from './builder/ResumeFormContact';
import ResumeFormExperience from './builder/ResumeFormExperience';
import ResumePreviewSheet from './builder/ResumePreviewSheet';

const INITIAL_RESUME = {
  fullName: 'Alex Rivera',
  title: 'Senior Full Stack Engineer',
  email: 'alex.rivera@devmail.io',
  phone: '(555) 382-9910',
  location: 'San Francisco, CA',
  linkedin: 'linkedin.com/in/alexrivera-dev',
  github: 'github.com/alexrivera-eng',
  summary: 'Senior Full Stack Engineer with 7+ years of expertise architecting high-throughput distributed web applications and modern React micro-frontends. Scaled platforms to 15M+ monthly active users and reduced latency by 45%. Specialized in TypeScript, React, Next.js, Node.js, GraphQL, PostgreSQL, and AWS.',
  experiences: [
    {
      id: 'exp_1',
      role: 'Lead Full Stack Engineer',
      company: 'CloudMatrix Systems',
      location: 'San Francisco, CA',
      period: '2021 - Present',
      bullets: [
        'Spearheaded migration from legacy monolithic architecture to Next.js and Go microservices, improving PageSpeed performance scores by 62% and saving $140,000 in annual AWS compute costs.',
        'Engineered distributed caching layer utilizing Redis and GraphQL federation handling 45,000 requests/sec with 99.99% uptime SLA.',
        'Led an agile squad of 8 software engineers, introducing automated CI/CD GitHub Actions pipelines that decreased deployment cycle times by 55%.'
      ]
    },
    {
      id: 'exp_2',
      role: 'Full Stack Software Engineer',
      company: 'Horizon Fintech',
      location: 'Austin, TX',
      period: '2018 - 2021',
      bullets: [
        'Developed real-time financial transaction dashboard in React, TypeScript, and WebSockets processing $25M in daily payment volume.',
        'Designed PostgreSQL database indexing and query optimization strategies that reduced critical endpoint response times from 1,200ms to 85ms.'
      ]
    }
  ],
  education: [
    {
      id: 'edu_1',
      degree: 'B.S. in Computer Science',
      school: 'University of Texas at Austin',
      period: '2014 - 2018'
    }
  ],
  skills: 'TypeScript, React, Next.js, Node.js, GraphQL, PostgreSQL, Redis, Docker, Kubernetes, AWS, CI/CD, Microservices, Python, SQL, RESTful APIs'
};

const DEFAULT_TARGET_JD = `Requirements: 5+ years experience in React, Next.js, TypeScript, Node.js, PostgreSQL, Redis, AWS, Docker, Kubernetes, Microservices, GraphQL, CI/CD pipelines, and high-throughput web systems.`;

export default function ResumeBuilderView() {
  const { savedResumeData, setSavedResumeData } = useAuth();
  const [resumeData, setResumeData] = useState(savedResumeData || INITIAL_RESUME);
  const [activeTemplate, setActiveTemplate] = useState('modern'); // 'modern', 'minimal', 'executive'
  const [liveAtsScore, setLiveAtsScore] = useState(92);
  const [activeSectionTab, setActiveSectionTab] = useState('contact');

  // Compute live ATS score as user modifies content
  useEffect(() => {
    const fullText = `
      ${resumeData.fullName} ${resumeData.title} ${resumeData.email} ${resumeData.phone} ${resumeData.location} ${resumeData.linkedin}
      SUMMARY: ${resumeData.summary}
      EXPERIENCE: ${resumeData.experiences.map(e => `${e.role} ${e.company} ${e.bullets.join(' ')}`).join(' ')}
      EDUCATION: ${resumeData.education.map(e => `${e.degree} ${e.school}`).join(' ')}
      SKILLS: ${resumeData.skills}
    `;

    try {
      const scan = runAtsScan(fullText, DEFAULT_TARGET_JD, resumeData.title, 'Target Org');
      setLiveAtsScore(scan.scores.overallScore);
    } catch (e) {}

    setSavedResumeData(resumeData);
  }, [resumeData]);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Top Header & Template Toolbar */}
      <div
        className="glass-panel no-print"
        style={{
          padding: '16px 24px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        <div>
          <h1 style={{ fontSize: '1.6rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileText size={22} color="var(--emerald)" />
            <span>Interactive Live Resume Builder</span>
          </h1>
          <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
            Real-time ATS parsing and PDF export
          </p>
        </div>

        {/* Live ATS Score Badge */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: 'rgba(16, 185, 129, 0.12)',
              border: '1px solid rgba(16, 185, 129, 0.4)',
              borderRadius: '99px',
              padding: '6px 16px'
            }}
          >
            <Zap size={16} color="var(--emerald)" />
            <span style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--emerald)' }}>
              Live ATS Score: <strong>{liveAtsScore}%</strong>
            </span>
          </div>

          {/* Template Selectors */}
          <div style={{ display: 'flex', gap: '6px' }}>
            <button
              type="button"
              onClick={() => setActiveTemplate('modern')}
              className={`btn btn-sm ${activeTemplate === 'modern' ? 'btn-primary' : 'btn-glass'}`}
            >
              Modern Cyber
            </button>
            <button
              type="button"
              onClick={() => setActiveTemplate('minimal')}
              className={`btn btn-sm ${activeTemplate === 'minimal' ? 'btn-primary' : 'btn-glass'}`}
            >
              Minimal Clean
            </button>
            <button
              type="button"
              onClick={() => setActiveTemplate('executive')}
              className={`btn btn-sm ${activeTemplate === 'executive' ? 'btn-primary' : 'btn-glass'}`}
            >
              Executive
            </button>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="btn btn-emerald btn-sm"
            style={{ gap: '6px' }}
          >
            <Printer size={16} />
            <span>Export Clean PDF</span>
          </button>
        </div>
      </div>

      {/* Side-by-Side Builder Layout */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(340px, 480px) 1fr',
          gap: '24px',
          alignItems: 'start'
        }}
      >
        {/* Left Column: Form Editor Controls (Hidden during print) */}
        <div className="glass-panel no-print" style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {/* Section Navigation Tabs */}
          <div style={{ display: 'flex', gap: '4px', overflowX: 'auto', paddingBottom: '6px' }}>
            {['contact', 'summary', 'experience', 'skills'].map(tab => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveSectionTab(tab)}
                className={`btn btn-sm ${activeSectionTab === tab ? 'btn-primary' : 'btn-glass'}`}
                style={{ textTransform: 'capitalize', fontSize: '0.78rem', padding: '5px 10px' }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Sub-component: Contact Form */}
          {activeSectionTab === 'contact' && (
            <ResumeFormContact
              resumeData={resumeData}
              setResumeData={setResumeData}
            />
          )}

          {/* Tab 2: Summary */}
          {activeSectionTab === 'summary' && (
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                Professional Summary (ATS High-Impact Formula)
              </label>
              <textarea
                className="textarea-glass"
                rows={6}
                value={resumeData.summary}
                onChange={(e) => setResumeData({ ...resumeData, summary: e.target.value })}
              />
            </div>
          )}

          {/* Sub-component: Experience Form */}
          {activeSectionTab === 'experience' && (
            <ResumeFormExperience
              experiences={resumeData.experiences}
              setResumeData={setResumeData}
            />
          )}

          {/* Tab 4: Skills */}
          {activeSectionTab === 'skills' && (
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '6px' }}>
                Technical Skills (Comma separated for ATS parsing)
              </label>
              <textarea
                className="textarea-glass"
                rows={5}
                value={resumeData.skills}
                onChange={(e) => setResumeData({ ...resumeData, skills: e.target.value })}
              />
            </div>
          )}
        </div>

        {/* Right Column: Sub-component Live Printable Sheet Preview */}
        <ResumePreviewSheet
          resumeData={resumeData}
          activeTemplate={activeTemplate}
        />
      </div>
    </div>
  );
}
