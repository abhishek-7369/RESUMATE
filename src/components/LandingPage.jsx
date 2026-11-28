import React from 'react';
import { 
  Sparkles, 
  Search, 
  Target, 
  FileText, 
  Mail, 
  Mic, 
  ArrowRight, 
  CheckCircle, 
  ShieldCheck, 
  Zap 
} from 'lucide-react';
import Hero3DSlideshow from './3d/Hero3DSlideshow';
import { SAMPLE_PRESETS } from '../services/sampleData';

export default function LandingPage({ onSelectTab, onLoadPresetAndScan }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
      {/* Hero Section */}
      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          alignItems: 'center',
          gap: '40px',
          paddingTop: '20px'
        }}
      >
        {/* Left Column: Headline, Subtitle, CTAs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
            <span className="badge-neon badge-cyan">
              <Sparkles size={13} /> 2026 Enhanced Career Suite
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Next-Gen Local AI Intelligence
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.4rem, 4.2vw, 3.6rem)',
              fontWeight: 800,
              lineHeight: 1.15,
              letterSpacing: '-0.03em'
            }}
          >
            Beat the ATS. Land the <span style={{ color: 'var(--cyan)' }}>Interview</span>.
          </h1>

          <p style={{ fontSize: '1.08rem', color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '540px' }}>
            Interactive ATS Resume Scanner, Intelligent ATS Platform Detector (Workday, Greenhouse, Taleo), Bullet Impact Scorer, AI Voice Mock Interviewer, and Live Resume Builder in one unified Cyber-Sleek dashboard.
          </p>

          {/* Quick Action Buttons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '14px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => onSelectTab('scanner')}
              className="btn btn-primary btn-lg"
            >
              <Search size={18} />
              <span>Launch ATS Scanner</span>
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              onClick={() => onSelectTab('builder')}
              className="btn btn-glass btn-lg"
            >
              <FileText size={18} />
              <span>Live Resume Builder</span>
            </button>
          </div>

          {/* 1-Click Fast Demo Presets */}
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.6)',
              border: '1px solid var(--glass-border)',
              borderRadius: '14px',
              padding: '14px 18px',
              marginTop: '8px'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', color: 'var(--cyan)', fontWeight: 600, marginBottom: '8px' }}>
              <Zap size={14} />
              <span>1-Click Instant Demo Scans:</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {SAMPLE_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => onLoadPresetAndScan(preset)}
                  className="btn btn-glass btn-sm"
                  style={{ fontSize: '0.8rem', padding: '6px 12px', borderRadius: '8px' }}
                >
                  <span>{preset.title}</span>
                  <span style={{ color: 'var(--cyan)', fontSize: '0.72rem' }}>({preset.badge})</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: 3D Interactive WebGL Slideshow */}
        <div>
          <Hero3DSlideshow />
        </div>
      </section>

      {/* Metrics Banner */}
      <section
        className="glass-panel"
        style={{
          padding: '24px 32px',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
          textAlign: 'center'
        }}
      >
        <div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--cyan)', fontFamily: 'var(--font-display)' }}>
            +3.8x
          </div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>Recruiter Interview Callback Rate</div>
        </div>

        <div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--violet)', fontFamily: 'var(--font-display)' }}>
            7+
          </div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>ATS Systems Detected (Workday, Greenhouse)</div>
        </div>

        <div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--emerald)', fontFamily: 'var(--font-display)' }}>
            100%
          </div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>Local Browser Privacy (Zero Cloud Logs)</div>
        </div>

        <div>
          <div style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--pink)', fontFamily: 'var(--font-display)' }}>
            &lt; 0.1s
          </div>
          <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>Instant Real-Time Heuristic Scoring</div>
        </div>
      </section>

      {/* Feature Grid Showcase */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        <div style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto' }}>
          <span className="badge-neon badge-violet" style={{ marginBottom: '12px' }}>
            Comprehensive Career Stack
          </span>
          <h2 style={{ fontSize: '2rem', marginBottom: '8px' }}>
            Everything You Need to Dominate the Job Search
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
            From applicant tracking system parsing to live salary negotiation battlecards and voice interview simulation.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '20px'
          }}
        >
          {/* Card 1: ATS Scanner & Detector */}
          <div
            className="glass-card-interactive"
            onClick={() => onSelectTab('scanner')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(6, 182, 212, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Search size={22} color="var(--cyan)" />
              </div>
              <span className="badge-neon badge-cyan">ATS Match</span>
            </div>
            <h3 style={{ fontSize: '1.18rem', marginBottom: '8px' }}>ATS Scanner & Platform Detector</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Identifies whether your target job uses Workday, Greenhouse, Taleo, or Lever. Pinpoints missing hard and soft skills.
            </p>
          </div>

          {/* Card 2: Bullet Point Scorer */}
          <div
            className="glass-card-interactive"
            onClick={() => onSelectTab('bullet')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(139, 92, 246, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Target size={22} color="var(--violet)" />
              </div>
              <span className="badge-neon badge-violet">AI Fixer</span>
            </div>
            <h3 style={{ fontSize: '1.18rem', marginBottom: '8px' }}>Bullet Impact Scorer & AI Rewriter</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Audits weak verbs and missing metrics. Generates 3 quantified, high-impact bullet variations ready to copy.
            </p>
          </div>

          {/* Card 3: Live Resume Builder */}
          <div
            className="glass-card-interactive"
            onClick={() => onSelectTab('builder')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <FileText size={22} color="var(--emerald)" />
              </div>
              <span className="badge-neon badge-emerald">Live Editor</span>
            </div>
            <h3 style={{ fontSize: '1.18rem', marginBottom: '8px' }}>Interactive Resume Builder & PDF</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Side-by-side template editor with real-time ATS score updates as you type. Instant clean PDF exporter.
            </p>
          </div>

          {/* Card 4: AI Mock Interview */}
          <div
            className="glass-card-interactive"
            onClick={() => onSelectTab('interview')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(236, 72, 153, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Mic size={22} color="var(--pink)" />
              </div>
              <span className="badge-neon badge-pink">Voice & Rapid</span>
            </div>
            <h3 style={{ fontSize: '1.18rem', marginBottom: '8px' }}>AI Mock Interview Simulator</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Practice Standard, Rapid-Fire 20s Blitz, or Audio Voice modes with Web Speech API audio synthesis and STAR scoring.
            </p>
          </div>

          {/* Card 5: AI Cover Letter */}
          <div
            className="glass-card-interactive"
            onClick={() => onSelectTab('cover')}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div style={{ width: '42px', height: '42px', borderRadius: '10px', background: 'rgba(245, 158, 11, 0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Mail size={22} color="var(--amber)" />
              </div>
              <span className="badge-neon badge-amber">Cover Letter</span>
            </div>
            <h3 style={{ fontSize: '1.18rem', marginBottom: '8px' }}>AI Cover Letter Generator</h3>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
              Tailor letters to target job descriptions across Professional, Energetic, Executive, and Creative tones.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
