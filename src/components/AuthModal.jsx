import React, { useState } from 'react';
import { X, Zap, ShieldCheck, Mail, Lock, User, Check, Sparkles } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function AuthModal({ isOpen, onClose }) {
  const { user, loginGuest, loginUser, logout } = useAuth();
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    loginUser(name || 'Job Seeker', email || 'user@devmail.io');
    onClose();
  };

  const handleGuest = () => {
    loginGuest();
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 200,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'rgba(6, 10, 18, 0.75)',
        backdropFilter: 'blur(12px)',
        padding: '20px'
      }}
      onClick={onClose}
    >
      <div
        className="glass-panel-elevated"
        style={{
          width: '100%',
          maxWidth: '460px',
          padding: '32px',
          position: 'relative'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            background: 'transparent',
            border: 'none',
            color: 'var(--text-muted)',
            cursor: 'pointer'
          }}
        >
          <X size={20} />
        </button>

        {user ? (
          /* User Profile View */
          <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--cyan) 0%, var(--violet) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  color: '#060a12',
                  margin: '0 auto 12px auto',
                  boxShadow: '0 0 24px rgba(6, 182, 212, 0.4)'
                }}
              >
                {user.name.charAt(0).toUpperCase()}
              </div>
              <h2 style={{ fontSize: '1.4rem' }}>{user.name}</h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{user.email}</p>
              <div style={{ marginTop: '8px' }}>
                <span className="badge-neon badge-emerald">
                  <ShieldCheck size={14} /> {user.tier || 'Pro Member'}
                </span>
              </div>
            </div>

            <div
              style={{
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid var(--glass-border)',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '20px',
                fontSize: '0.88rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Status:</span>
                <span style={{ color: 'var(--emerald)', fontWeight: 600 }}>Active (Offline/Local Engine)</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Storage:</span>
                <span>Local Browser Encrypted</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-muted)' }}>ATS Optimizations:</span>
                <span style={{ color: 'var(--cyan)', fontWeight: 700 }}>Unlimited Scans</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                logout();
                onClose();
              }}
              className="btn btn-glass"
              style={{ width: '100%', borderColor: 'rgba(244, 63, 94, 0.4)', color: 'var(--rose)' }}
            >
              Sign Out
            </button>
          </div>
        ) : (
          /* Login & Registration Form */
          <div>
            <div style={{ textAlign: 'center', marginBottom: '24px' }}>
              <div
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, var(--cyan) 0%, var(--violet) 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 12px auto'
                }}
              >
                <Zap size={26} color="#060a12" />
              </div>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '4px' }}>
                {isRegister ? 'Create Resumate Account' : 'Welcome Back'}
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem' }}>
                Save your scans, resume drafts, and interview scores
              </p>
            </div>

            {/* Quick 1-Click Guest Access */}
            <button
              type="button"
              onClick={handleGuest}
              className="btn btn-primary"
              style={{ width: '100%', marginBottom: '16px' }}
            >
              <Sparkles size={18} />
              <span>1-Click Demo Access (Guest Pro)</span>
            </button>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                margin: '16px 0',
                color: 'var(--text-dim)',
                fontSize: '0.8rem'
              }}
            >
              <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }} />
              <span>OR ENTER CREDENTIALS</span>
              <div style={{ flex: 1, height: '1px', background: 'var(--glass-border)' }} />
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {isRegister && (
                <div>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Alex Rivera"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="input-glass"
                  />
                </div>
              )}

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="alex.rivera@devmail.io"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="input-glass"
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="input-glass"
                />
              </div>

              <button
                type="submit"
                className="btn btn-violet"
                style={{ width: '100%', marginTop: '8px' }}
              >
                {isRegister ? 'Create Account' : 'Sign In'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <button
                type="button"
                onClick={() => setIsRegister(!isRegister)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--cyan)',
                  fontSize: '0.84rem',
                  cursor: 'pointer',
                  textDecoration: 'underline'
                }}
              >
                {isRegister ? 'Already have an account? Sign In' : "Don't have an account? Create one"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
