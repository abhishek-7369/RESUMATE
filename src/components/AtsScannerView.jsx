import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import { 
  Search, 
  Upload, 
  FileText, 
  RefreshCw, 
  ArrowRight
} from 'lucide-react';
import { runAtsScan } from '../services/atsEngine';
import { detectAtsPlatform } from '../services/atsDetectorEngine';
import { extractTextFromPdf } from '../services/pdfParser';
import { SAMPLE_PRESETS } from '../services/sampleData';
import { useAuth } from '../context/AuthContext';

// Modular Sub-Components
import PresetSelector from './common/PresetSelector';
import ScoreGauge from './ats/ScoreGauge';
import AtsDetectorCard from './ats/AtsDetectorCard';
import SkillsGapBadges from './ats/SkillsGapBadges';
import FormattingAuditList from './ats/FormattingAuditList';

export default function AtsScannerView({ initialPreset, onSendToBuilder, onSendToCoverLetter }) {
  const { addScanToHistory } = useAuth();

  const [resumeText, setResumeText] = useState(initialPreset ? initialPreset.resumeText : SAMPLE_PRESETS[0].resumeText);
  const [jobDescription, setJobDescription] = useState(initialPreset ? initialPreset.jobDescription : SAMPLE_PRESETS[0].jobDescription);
  const [jobTitle, setJobTitle] = useState(initialPreset ? initialPreset.title : SAMPLE_PRESETS[0].title);
  const [companyName, setCompanyName] = useState(initialPreset ? initialPreset.company : SAMPLE_PRESETS[0].company);
  const [jdUrl, setJdUrl] = useState('');
  const [fileName, setFileName] = useState('sample_resume.pdf');
  const [selectedPresetId, setSelectedPresetId] = useState(initialPreset?.id || SAMPLE_PRESETS[0].id);

  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState(null);
  const [atsDetection, setAtsDetection] = useState(null);

  // Handle PDF file upload
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setFileName(file.name);
    if (file.type === 'application/pdf') {
      try {
        const buffer = await file.arrayBuffer();
        const extracted = await extractTextFromPdf(buffer);
        if (extracted && extracted.trim().length > 30) {
          setResumeText(extracted);
        }
      } catch (err) {
        console.error('Failed to parse PDF', err);
      }
    } else {
      const text = await file.text();
      setResumeText(text);
    }
  };

  // Run ATS scan
  const handleRunScan = () => {
    if (!resumeText.trim() || !jobDescription.trim()) return;

    setIsScanning(true);
    setScanResult(null);

    setTimeout(() => {
      try {
        const result = runAtsScan(resumeText, jobDescription, jobTitle, companyName);
        const platformResult = detectAtsPlatform(jobDescription, jdUrl);
        setScanResult(result);
        setAtsDetection(platformResult);

        // Save scan to history
        addScanToHistory({
          title: jobTitle || 'Position',
          company: companyName || 'Company',
          score: result.scores.overallScore,
          matchedHardCount: result.hardSkills.matched.length,
          missingHardCount: result.hardSkills.missing.length
        });

        // Confetti celebration if high match
        if (result.scores.overallScore >= 75) {
          try {
            confetti({
              particleCount: 80,
              spread: 70,
              origin: { y: 0.6 }
            });
          } catch (e) {}
        }
      } catch (err) {
        console.error('Scan failed', err);
      } finally {
        setIsScanning(false);
      }
    }, 850);
  };

  // Load Preset
  const handleLoadPreset = (preset) => {
    setSelectedPresetId(preset.id);
    setResumeText(preset.resumeText);
    setJobDescription(preset.jobDescription);
    setJobTitle(preset.title);
    setCompanyName(preset.company);
    setFileName(`${preset.id}_resume.pdf`);
    setScanResult(null);
    setAtsDetection(null);
  };

  const canScan = resumeText.trim().length > 20 && jobDescription.trim().length > 20;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
      {/* 1-Click Demo Profiles Bar */}
      <PresetSelector
        selectedId={selectedPresetId}
        onSelectPreset={handleLoadPreset}
      />

      {/* Dual Input Workspace (Resume vs JD) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: '24px'
        }}
      >
        {/* Left: Resume Input */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <FileText size={18} color="var(--cyan)" />
              <h2 style={{ fontSize: '1.15rem' }}>Your Resume</h2>
            </div>

            <label
              className="btn btn-glass btn-sm"
              style={{ cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px' }}
            >
              <Upload size={14} />
              <span>Upload PDF</span>
              <input
                type="file"
                accept=".pdf,.txt,.doc,.docx"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </label>
          </div>

          {fileName && (
            <div style={{ fontSize: '0.8rem', color: 'var(--cyan)', background: 'rgba(6, 182, 212, 0.08)', padding: '6px 12px', borderRadius: '8px' }}>
              Loaded File: <strong>{fileName}</strong>
            </div>
          )}

          <textarea
            className="textarea-glass"
            rows={14}
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            placeholder="Paste your plain resume text or upload PDF above..."
            style={{ fontSize: '0.88rem', fontFamily: 'var(--font-mono)' }}
          />
        </div>

        {/* Right: Job Description Input */}
        <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={18} color="var(--violet)" />
              <h2 style={{ fontSize: '1.15rem' }}>Target Job Description</h2>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                Job Title
              </label>
              <input
                type="text"
                className="input-glass"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                placeholder="Senior Full Stack Engineer"
              />
            </div>
            <div>
              <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
                Company Name
              </label>
              <input
                type="text"
                className="input-glass"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder="CloudScale AI"
              />
            </div>
          </div>

          <div>
            <label style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>
              Job Posting URL (Optional - Helps ATS Detection)
            </label>
            <input
              type="url"
              className="input-glass"
              value={jdUrl}
              onChange={(e) => setJdUrl(e.target.value)}
              placeholder="https://boards.greenhouse.io/... or https://jobs.lever.co/..."
            />
          </div>

          <textarea
            className="textarea-glass"
            rows={10}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste the full job description requirements here..."
            style={{ fontSize: '0.88rem' }}
          />
        </div>
      </div>

      {/* Action Button */}
      <div style={{ textAlign: 'center' }}>
        <button
          type="button"
          disabled={!canScan || isScanning}
          onClick={handleRunScan}
          className="btn btn-primary btn-lg"
          style={{ minWidth: '260px' }}
        >
          {isScanning ? (
            <>
              <RefreshCw size={18} className="animate-spin" />
              <span>Scanning ATS Heuristics...</span>
            </>
          ) : (
            <>
              <Search size={18} />
              <span>Run Comprehensive ATS Scan</span>
              <ArrowRight size={18} />
            </>
          )}
        </button>
      </div>

      {/* Scanning Radar Overlay Animation */}
      {isScanning && (
        <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', margin: '20px auto', maxWidth: '560px' }}>
          <div className="radar-scanner" />
          <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>
            Extracting Keywords & Matching ATS Taxonomy...
          </h3>
          <p style={{ fontSize: '0.86rem', color: 'var(--text-muted)' }}>
            Cross-referencing technical skills, standard ATS section headings, and platform parsing rules.
          </p>
        </div>
      )}

      {/* Scan Results View */}
      {scanResult && !isScanning && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', marginTop: '8px' }}>
          {/* Modular Score Gauge Card with Quick Actions */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <ScoreGauge
              overallScore={scanResult.scores.overallScore}
              hardScore={scanResult.scores.hardScore}
              softScore={scanResult.scores.softScore}
              formatScore={scanResult.scores.formatScore}
              jobTitle={jobTitle}
              companyName={companyName}
            />

            {/* Quick Action Navigation Buttons */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
              <button
                type="button"
                onClick={onSendToBuilder}
                className="btn btn-emerald btn-sm"
              >
                <span>⚡ Fix in Resume Builder</span>
              </button>
              <button
                type="button"
                onClick={onSendToCoverLetter}
                className="btn btn-glass btn-sm"
              >
                <span>✉️ Generate Cover Letter</span>
              </button>
            </div>
          </div>

          {/* Modular ATS Platform Detector Card */}
          <AtsDetectorCard detection={atsDetection} />

          {/* Modular Hard & Soft Skills Gap Badges */}
          <SkillsGapBadges
            hardSkills={scanResult.hardSkills}
            softSkills={scanResult.softSkills}
          />

          {/* Modular Formatting Checklist */}
          <FormattingAuditList searchability={scanResult.searchability} />
        </div>
      )}
    </div>
  );
}
