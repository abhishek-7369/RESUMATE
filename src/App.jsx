import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import ParticleBackground from './components/3d/ParticleBackground';

// Views
import LandingPage from './components/LandingPage';
import AtsScannerView from './components/AtsScannerView';
import BulletScorerView from './components/BulletScorerView';
import ResumeBuilderView from './components/ResumeBuilderView';
import CoverLetterView from './components/CoverLetterView';
import MockInterviewView from './components/MockInterviewView';

export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [theme, setTheme] = useState('dark');
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [selectedPreset, setSelectedPreset] = useState(null);

  // Sync theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleLoadPresetAndScan = (preset) => {
    setSelectedPreset(preset);
    setActiveTab('scanner');
  };

  return (
    <div className="app-container">
      {/* Background Particle Constellation */}
      <ParticleBackground />

      {/* Glassmorphic Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenAuth={() => setIsAuthOpen(true)}
        theme={theme}
        toggleTheme={toggleTheme}
      />

      {/* Main Content Workspace */}
      <main className="main-content">
        {activeTab === 'overview' && (
          <LandingPage
            onSelectTab={setActiveTab}
            onLoadPresetAndScan={handleLoadPresetAndScan}
          />
        )}

        {activeTab === 'scanner' && (
          <AtsScannerView
            initialPreset={selectedPreset}
            onSendToBuilder={() => setActiveTab('builder')}
            onSendToCoverLetter={() => setActiveTab('cover')}
          />
        )}

        {activeTab === 'bullet' && <BulletScorerView />}

        {activeTab === 'builder' && <ResumeBuilderView />}

        {activeTab === 'cover' && <CoverLetterView />}

        {activeTab === 'interview' && <MockInterviewView />}
      </main>

      {/* Footer */}
      <footer
        className="no-print"
        style={{
          borderTop: '1px solid var(--glass-border)',
          background: 'rgba(6, 10, 18, 0.85)',
          backdropFilter: 'blur(16px)',
          padding: '24px 20px',
          marginTop: 'auto'
        }}
      >
        <div
          style={{
            maxWidth: '1440px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '12px'
          }}
        >
          <div style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            <strong>Resumate 2.0 (Enhanced Edition)</strong> — Cyber-Sleek ATS Intelligence & Career Platform
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '0.8rem', color: 'var(--text-dim)' }}>
            <span style={{ color: 'var(--emerald)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--emerald)' }} />
              Local NLP Engines Online
            </span>
            <span>•</span>
            <span>Workday & Greenhouse Compatible</span>
          </div>
        </div>
      </footer>

      {/* Auth & Profile Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
      />
    </div>
  );
}
