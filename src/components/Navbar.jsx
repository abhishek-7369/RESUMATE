import React from 'react';
import { 
  Sparkles, 
  Search, 
  Target, 
  FileText, 
  Mail, 
  Mic, 
  DollarSign, 
  Kanban, 
  User, 
  Sun, 
  Moon,
  Zap
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const NAV_TABS = [
  { id: 'overview', label: 'Overview', icon: Sparkles },
  { id: 'scanner', label: 'ATS Scanner', icon: Search, badge: 'Core' },
  { id: 'bullet', label: 'Bullet Scorer', icon: Target, badge: 'AI Fix' },
  { id: 'builder', label: 'Resume Builder', icon: FileText, badge: 'Live' },
  { id: 'cover', label: 'Cover Letter', icon: Mail },
  { id: 'interview', label: 'Mock Interview', icon: Mic, badge: 'Voice' }
];

export default function Navbar({ activeTab, setActiveTab, onOpenAuth, theme, toggleTheme }) {
  const { user } = useAuth();

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 100,
        background: 'rgba(6, 10, 18, 0.85)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--glass-border)',
        padding: '0 20px'
      }}
    >
      <div
        style={{
          maxWidth: '1440px',
          margin: '0 auto',
          height: '70px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '16px'
        }}
      >
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('overview')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            userSelect: 'none'
          }}
        >
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--cyan) 0%, var(--violet) 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#060a12',
              fontWeight: 800,
              boxShadow: '0 0 16px rgba(6, 182, 212, 0.4)'
            }}
          >
            <Zap size={22} color="#060a12" fill="#060a12" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.28rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
                Resu<span style={{ color: 'var(--cyan)' }}>mate</span>
              </span>
              <span className="badge-neon badge-cyan" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                2.0 PRO
              </span>
            </div>
            <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)', display: 'block', marginTop: '-2px' }}>
              Cyber-Sleek Career Suite
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '4px',
            overflowX: 'auto',
            padding: '4px',
            maxWidth: '820px'
          }}
          className="nav-tabs-scroll"
        >
          {NAV_TABS.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 13px',
                  borderRadius: '10px',
                  fontSize: '0.84rem',
                  fontWeight: isActive ? 700 : 500,
                  color: isActive ? '#ffffff' : 'var(--text-secondary)',
                  background: isActive ? 'rgba(6, 182, 212, 0.14)' : 'transparent',
                  border: isActive ? '1px solid rgba(6, 182, 212, 0.4)' : '1px solid transparent',
                  boxShadow: isActive ? '0 0 14px rgba(6, 182, 212, 0.2)' : 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s ease'
                }}
              >
                <Icon size={16} color={isActive ? 'var(--cyan)' : 'currentColor'} />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    style={{
                      fontSize: '0.62rem',
                      padding: '1px 5px',
                      borderRadius: '99px',
                      background: isActive ? 'var(--cyan)' : 'rgba(255, 255, 255, 0.1)',
                      color: isActive ? '#060a12' : 'var(--text-dim)',
                      fontWeight: 700
                    }}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Actions: Auth & Theme */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button
            type="button"
            onClick={toggleTheme}
            className="btn btn-glass btn-sm"
            style={{ padding: '8px', borderRadius: '10px' }}
            title="Toggle Visual Mode"
          >
            {theme === 'dark' ? <Sun size={17} color="var(--amber)" /> : <Moon size={17} />}
          </button>

          <button
            type="button"
            onClick={onOpenAuth}
            className="btn btn-glass btn-sm"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              borderRadius: '10px',
              padding: '7px 14px',
              borderColor: user ? 'rgba(16, 185, 129, 0.4)' : 'var(--glass-border)'
            }}
          >
            <div
              style={{
                width: '24px',
                height: '24px',
                borderRadius: '50%',
                background: user ? 'linear-gradient(135deg, var(--emerald) 0%, var(--cyan) 100%)' : 'rgba(255,255,255,0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.75rem',
                fontWeight: 700,
                color: user ? '#060a12' : '#ffffff'
              }}
            >
              {user ? user.name.charAt(0).toUpperCase() : <User size={14} />}
            </div>
            <span style={{ fontSize: '0.84rem' }}>
              {user ? user.name.split(' ')[0] : 'Sign In'}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
