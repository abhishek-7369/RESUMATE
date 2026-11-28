import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  HelpCircle, 
  Sparkles, 
  Radio, 
  Flame, 
  CheckCircle 
} from 'lucide-react';
import { 
  INTERVIEW_ROLES, 
  evaluateInterviewAnswer, 
  speakQuestion, 
  stopSpeaking 
} from '../services/interviewEngine';

// Sub-components
import VoiceWaveform from './interview/VoiceWaveform';
import RapidTimer from './interview/RapidTimer';
import StarScorecard from './interview/StarScorecard';

export default function MockInterviewView() {
  const [selectedRoleId, setSelectedRoleId] = useState('swe');
  const [activeMode, setActiveMode] = useState('voice'); // 'voice', 'standard', 'rapid'
  const [questionIdx, setQuestionIdx] = useState(0);
  const [showHints, setShowHints] = useState(false);

  const [userAnswer, setUserAnswer] = useState('');
  const [evaluation, setEvaluation] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isListening, setIsListening] = useState(false);

  // Rapid-Fire 20s Countdown Timer
  const [timeLeft, setTimeLeft] = useState(20);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const timerRef = useRef(null);

  const currentRole = INTERVIEW_ROLES.find(r => r.id === selectedRoleId) || INTERVIEW_ROLES[0];
  const currentQuestion = currentRole.questions[questionIdx] || currentRole.questions[0];

  // Speech Recognition setup (Web Speech API)
  const recognitionRef = useRef(null);

  useEffect(() => {
    if (typeof window !== 'undefined' && ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SpeechRecognition();
      rec.continuous = true;
      rec.interimResults = true;
      rec.lang = 'en-US';

      rec.onresult = (event) => {
        let transcript = '';
        for (let i = 0; i < event.results.length; i++) {
          transcript += event.results[i][0].transcript + ' ';
        }
        setUserAnswer(transcript);
      };

      rec.onerror = (err) => {
        console.warn('Speech recognition error', err);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }

    return () => {
      stopSpeaking();
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Handle Rapid-Fire Mode timer
  useEffect(() => {
    if (activeMode === 'rapid' && isTimerRunning && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsTimerRunning(false);
            handleEvaluate();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [activeMode, isTimerRunning, timeLeft]);

  // Read question aloud (Voice mode)
  const handleSpeakQuestion = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      speakQuestion(currentQuestion.question, () => {
        setIsSpeaking(false);
      });
    }
  };

  // Toggle Voice Input Recording
  const handleToggleListening = () => {
    if (!recognitionRef.current) {
      alert('Speech recognition is not supported in this browser. You can type your answer in the text box below.');
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      setUserAnswer('');
      recognitionRef.current.start();
      setIsListening(true);
    }
  };

  // Evaluate Answer
  const handleEvaluate = () => {
    const result = evaluateInterviewAnswer(userAnswer, currentQuestion);
    setEvaluation(result);
  };

  // Next Question
  const handleNextQuestion = () => {
    stopSpeaking();
    setIsSpeaking(false);
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
    const nextIdx = (questionIdx + 1) % currentRole.questions.length;
    setQuestionIdx(nextIdx);
    setUserAnswer('');
    setEvaluation(null);
    setShowHints(false);
    setTimeLeft(20);
    setIsTimerRunning(false);
  };

  const handleStartRapidFire = () => {
    setTimeLeft(20);
    setIsTimerRunning(true);
    setUserAnswer('');
    setEvaluation(null);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
      {/* Header */}
      <div>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <span className="badge-neon badge-pink">
            <Mic size={13} /> AI Simulator & Speech Engine
          </span>
          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            Real-Time STAR Method Feedback
          </span>
        </div>
        <h1 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>
          AI Mock Interview Simulator
        </h1>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '680px' }}>
          Train role-specific interview responses with real-time AI audio voice delivery, timed rapid-fire blitz drills, and STAR scoring.
        </p>
      </div>

      {/* Mode & Role Selectors Bar */}
      <div
        className="glass-panel"
        style={{
          padding: '16px 20px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '16px'
        }}
      >
        {/* Role Selector */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>Target Role:</span>
          <select
            className="select-glass"
            value={selectedRoleId}
            onChange={(e) => {
              setSelectedRoleId(e.target.value);
              setQuestionIdx(0);
              setUserAnswer('');
              setEvaluation(null);
            }}
            style={{ width: 'auto', padding: '6px 12px', fontSize: '0.86rem' }}
          >
            {INTERVIEW_ROLES.map(role => (
              <option key={role.id} value={role.id} style={{ background: '#0b1329' }}>
                {role.name}
              </option>
            ))}
          </select>
        </div>

        {/* 3 Interaction Modes */}
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            onClick={() => { setActiveMode('voice'); setIsTimerRunning(false); }}
            className={`btn btn-sm ${activeMode === 'voice' ? 'btn-primary' : 'btn-glass'}`}
            style={{ gap: '6px' }}
          >
            <Radio size={14} /> <span>Audio / Voice Mode</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveMode('rapid'); setIsTimerRunning(false); setTimeLeft(20); }}
            className={`btn btn-sm ${activeMode === 'rapid' ? 'btn-violet' : 'btn-glass'}`}
            style={{ gap: '6px' }}
          >
            <Flame size={14} /> <span>Rapid-Fire 20s Blitz</span>
          </button>

          <button
            type="button"
            onClick={() => { setActiveMode('standard'); setIsTimerRunning(false); }}
            className={`btn btn-sm ${activeMode === 'standard' ? 'btn-primary' : 'btn-glass'}`}
            style={{ gap: '6px' }}
          >
            <CheckCircle size={14} /> <span>Standard STAR</span>
          </button>
        </div>
      </div>

      {/* Main Question & Simulator Panel */}
      <div
        className="glass-panel-elevated"
        style={{
          padding: '32px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px'
        }}
      >
        {/* Question Header & Category */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span className="badge-neon badge-cyan">
              {currentQuestion.category}
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-dim)' }}>
              Question {questionIdx + 1} of {currentRole.questions.length}
            </span>
          </div>

          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            {/* Voice Read Aloud Button */}
            <button
              type="button"
              onClick={handleSpeakQuestion}
              className={`btn btn-sm ${isSpeaking ? 'btn-primary' : 'btn-glass'}`}
              style={{ gap: '6px' }}
            >
              {isSpeaking ? <VolumeX size={15} /> : <Volume2 size={15} />}
              <span>{isSpeaking ? 'Stop Audio' : 'AI Speak Question'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowHints(!showHints)}
              className="btn btn-glass btn-sm"
              style={{ gap: '6px' }}
            >
              <HelpCircle size={15} />
              <span>{showHints ? 'Hide Hints' : 'View Hints'}</span>
            </button>

            <button
              type="button"
              onClick={handleNextQuestion}
              className="btn btn-glass btn-sm"
            >
              Next Question →
            </button>
          </div>
        </div>

        {/* The Question Text */}
        <div
          style={{
            background: 'rgba(6, 10, 18, 0.5)',
            borderLeft: '4px solid var(--cyan)',
            padding: '20px 24px',
            borderRadius: '0 12px 12px 0'
          }}
        >
          <h2 style={{ fontSize: '1.28rem', fontWeight: 600, lineHeight: 1.5 }}>
            "{currentQuestion.question}"
          </h2>
        </div>

        {/* Hints Box */}
        {showHints && (
          <div
            style={{
              background: 'rgba(139, 92, 246, 0.08)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '12px',
              padding: '16px',
              fontSize: '0.86rem'
            }}
          >
            <strong style={{ color: 'var(--violet)', display: 'block', marginBottom: '6px' }}>
              💡 Recruiter Evaluation Benchmarks:
            </strong>
            <ul style={{ paddingLeft: '20px', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {currentQuestion.hints.map((hint, idx) => (
                <li key={idx}>{hint}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Sub-component: Rapid-Fire Timer Widget */}
        {activeMode === 'rapid' && (
          <RapidTimer
            timeLeft={timeLeft}
            isTimerRunning={isTimerRunning}
            onStartRapidFire={handleStartRapidFire}
          />
        )}

        {/* Sub-component: Voice Waveform Visualizer */}
        <VoiceWaveform
          isListening={isListening}
          isSpeaking={isSpeaking}
        />

        {/* User Response Input Box */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <label style={{ fontSize: '0.88rem', fontWeight: 600 }}>
              Your Response (Speak or Type):
            </label>

            <button
              type="button"
              onClick={handleToggleListening}
              className={`btn btn-sm ${isListening ? 'btn-primary' : 'btn-glass'}`}
              style={{ gap: '6px' }}
            >
              {isListening ? <MicOff size={15} /> : <Mic size={15} />}
              <span>{isListening ? 'Stop Recording' : 'Record Voice Answer'}</span>
            </button>
          </div>

          <textarea
            className="textarea-glass"
            rows={5}
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            placeholder="Structure your answer using STAR (Situation, Task, Action, Result)..."
            style={{ fontSize: '0.94rem', lineHeight: 1.6 }}
          />

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button
              type="button"
              onClick={handleEvaluate}
              disabled={userAnswer.trim().length < 5}
              className="btn btn-primary"
              style={{ gap: '8px' }}
            >
              <Sparkles size={16} />
              <span>Evaluate Answer & Get STAR Score</span>
            </button>
          </div>
        </div>

        {/* Sub-component: STAR Evaluation Results Scorecard */}
        <StarScorecard evaluation={evaluation} />
      </div>
    </div>
  );
}
