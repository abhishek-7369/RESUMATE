import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

const DEFAULT_APPLICATIONS = [
  {
    id: 'app_1',
    company: 'Stripe',
    role: 'Staff Full Stack Engineer',
    stage: 'Interviewing',
    matchScore: 92,
    salary: '$180k - $240k',
    dateAdded: '2026-08-10',
    interviewDate: 'Aug 24, 2:00 PM',
    notes: 'Passed initial recruiter screen. Next round is 45-min system design and code pairing.'
  },
  {
    id: 'app_2',
    company: 'Vercel',
    role: 'Senior React / Next.js Specialist',
    stage: 'Offer',
    matchScore: 96,
    salary: '$190k - $225k',
    dateAdded: '2026-08-05',
    interviewDate: 'Offer Review Phase',
    notes: 'Written offer received! Evaluating equity grant and remote stipend.'
  },
  {
    id: 'app_3',
    company: 'OpenAI Ecosystem',
    role: 'AI Application Engineer',
    stage: 'Applied',
    matchScore: 88,
    salary: '$200k - $260k',
    dateAdded: '2026-08-14',
    interviewDate: 'Awaiting response',
    notes: 'Applied via Greenhouse with customized Cover Letter and tailored resume.'
  },
  {
    id: 'app_4',
    company: 'Linear',
    role: 'Lead Frontend Architect',
    stage: 'Saved',
    matchScore: 85,
    salary: '$175k - $210k',
    dateAdded: '2026-08-17',
    interviewDate: 'Not applied yet',
    notes: 'Targeting referral through alumni network.'
  }
];

export function AuthProvider({ children }) {
  // User profile state
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('resumate_user');
    return saved ? JSON.parse(saved) : {
      name: 'Alex Rivera',
      email: 'alex.rivera@devmail.io',
      isGuest: true,
      title: 'Senior Full Stack Engineer',
      tier: 'Pro Member'
    };
  });

  // Kanban Application Tracker state
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('resumate_applications');
    return saved ? JSON.parse(saved) : DEFAULT_APPLICATIONS;
  });

  // Scan History state
  const [scanHistory, setScanHistory] = useState(() => {
    const saved = localStorage.getItem('resumate_scan_history');
    return saved ? JSON.parse(saved) : [];
  });

  // Active Draft Resume
  const [savedResumeData, setSavedResumeData] = useState(() => {
    const saved = localStorage.getItem('resumate_builder_draft');
    return saved ? JSON.parse(saved) : null;
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('resumate_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('resumate_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('resumate_scan_history', JSON.stringify(scanHistory));
  }, [scanHistory]);

  useEffect(() => {
    if (savedResumeData) {
      localStorage.setItem('resumate_builder_draft', JSON.stringify(savedResumeData));
    }
  }, [savedResumeData]);

  // Auth actions
  const loginGuest = () => {
    setUser({
      name: 'Alex Rivera (Demo Pro)',
      email: 'alex.rivera@devmail.io',
      isGuest: true,
      title: 'Senior Full Stack Engineer',
      tier: 'Pro Member'
    });
  };

  const loginUser = (name, email) => {
    setUser({
      name: name || 'User',
      email: email || 'user@example.com',
      isGuest: false,
      title: 'Tech Professional',
      tier: 'Pro Member'
    });
  };

  const logout = () => {
    setUser(null);
  };

  // Kanban actions
  const addApplication = (app) => {
    const newApp = {
      id: 'app_' + Date.now(),
      dateAdded: new Date().toISOString().split('T')[0],
      ...app
    };
    setApplications(prev => [newApp, ...prev]);
  };

  const updateApplicationStage = (appId, newStage) => {
    setApplications(prev => prev.map(app => app.id === appId ? { ...app, stage: newStage } : app));
  };

  const deleteApplication = (appId) => {
    setApplications(prev => prev.filter(app => app.id !== appId));
  };

  // History action
  const addScanToHistory = (scan) => {
    setScanHistory(prev => [{
      id: 'scan_' + Date.now(),
      date: new Date().toLocaleDateString(),
      ...scan
    }, ...prev.slice(0, 9)]);
  };

  return (
    <AuthContext.Provider value={{
      user,
      loginGuest,
      loginUser,
      logout,
      applications,
      addApplication,
      updateApplicationStage,
      deleteApplication,
      scanHistory,
      addScanToHistory,
      savedResumeData,
      setSavedResumeData
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
