// Intelligent ATS Platform Detector (Workday, Greenhouse, Taleo, Lever, iCIMS, Ashby, SmartRecruiters)

export const ATS_PROFILES = {
  workday: {
    id: 'workday',
    name: 'Workday ATS',
    badge: 'Enterprise Strict',
    difficulty: 'High',
    color: '#06b6d4',
    parserQuirks: [
      'Strict linear text extraction: Multi-column layouts often mix paragraphs.',
      'Header/Footer text is frequently stripped out or ignored.',
      'Requires exact standard section titles (e.g., "Work Experience", "Education").',
      'Table parsing is fragile; plain bulleted text is strongly recommended.'
    ],
    recommendations: [
      'Use single-column layout only; avoid nested text boxes.',
      'Match exact capitalization of target skills.',
      'Include job titles matching the posting verbatim.'
    ]
  },
  greenhouse: {
    id: 'greenhouse',
    name: 'Greenhouse',
    badge: 'Modern Tech Standard',
    difficulty: 'Medium',
    color: '#10b981',
    parserQuirks: [
      'Excellent PDF text parser with high OCR accuracy.',
      'Supports automated keyword tag scoring and recruiter search filtering.',
      'Preserves external links (GitHub, LinkedIn, Portfolio) for hiring managers.'
    ],
    recommendations: [
      'Keep LinkedIn & GitHub URLs clean and clickable.',
      'Ensure top 5 required skills appear in both summary and experience bullets.',
      'PDF format is ideal.'
    ]
  },
  lever: {
    id: 'lever',
    name: 'Lever (LeverHire)',
    badge: 'Fast-Growth / Startups',
    difficulty: 'Low-Medium',
    color: '#8b5cf6',
    parserQuirks: [
      'Aggressive auto-parsing of contact details and work history dates.',
      'Recruiters heavily search by Boolean keywords and tech stacks.',
      'Parses GitHub repositories and social profiles automatically.'
    ],
    recommendations: [
      'Explicitly write Start and End dates (Month Year format: e.g. "Jan 2021 - Present").',
      'Include clear technical skills section at top or bottom.'
    ]
  },
  taleo: {
    id: 'taleo',
    name: 'Oracle Taleo',
    badge: 'Legacy Corporate',
    difficulty: 'Very High',
    color: '#f43f5e',
    parserQuirks: [
      'Oldest legacy ATS parser; severely breaks on complex graphics, tables, or icons.',
      'Replaces non-ASCII symbols (fancy quotes, non-standard bullets) with gibberish.',
      'Scores strictly on keyword density and exact match phrases.'
    ],
    recommendations: [
      'Use standard round bullet points (•) or dashes (-).',
      'Avoid graphics, charts, and two-column grids completely.',
      'Double check that all abbreviations are also written in full (e.g., "AWS (Amazon Web Services)").'
    ]
  },
  icims: {
    id: 'icims',
    name: 'iCIMS Talent Cloud',
    badge: 'Global Enterprise',
    difficulty: 'High',
    color: '#f59e0b',
    parserQuirks: [
      'High-volume automated screening filters and knockout question rules.',
      'Requires clean, chronological work history without overlapping gaps.',
      'Favors resumes with clear educational degrees and accredited institutions.'
    ],
    recommendations: [
      'Keep chronological experience clean and formatted consistently.',
      'List degree, major, and graduation year clearly.'
    ]
  },
  ashby: {
    id: 'ashby',
    name: 'Ashby HQ',
    badge: 'Next-Gen AI ATS',
    difficulty: 'Low',
    color: '#ec4899',
    parserQuirks: [
      'State-of-the-art semantic parsing with full text search.',
      'Parses modern PDF designs well, but still scores higher on clear metric-driven bullets.',
      'Focuses heavily on candidate trajectory and quantifiable milestones.'
    ],
    recommendations: [
      'Focus on quantified achievements (%, $, team scale).',
      'Clean PDF typography renders crisp recruiter previews.'
    ]
  },
  smartrecruiters: {
    id: 'smartrecruiters',
    name: 'SmartRecruiters',
    badge: 'Enterprise AI Suite',
    difficulty: 'Medium',
    color: '#38bdf8',
    parserQuirks: [
      'Auto-matches candidate skills to job requirements using semantic vector clustering.',
      'Allows recruiters to filter candidates by percentage match score.'
    ],
    recommendations: [
      'Ensure high skill keyword coverage to surpass the 75%+ threshold.',
      'List specific tools and frameworks rather than generic buzzwords.'
    ]
  }
};

// Heuristic detector: parses job description text & URL patterns
export function detectAtsPlatform(jdText = '', url = '') {
  const text = (jdText + ' ' + url).toLowerCase();

  if (text.includes('myworkdayjobs') || text.includes('workday') || text.includes('wd1') || text.includes('wd3') || text.includes('wd5')) {
    return { platform: ATS_PROFILES.workday, confidence: 95, reason: 'Detected Workday URL/keywords in application portal metadata.' };
  }
  if (text.includes('greenhouse.io') || text.includes('boards.greenhouse') || text.includes('grnh.se') || text.includes('greenhouse')) {
    return { platform: ATS_PROFILES.greenhouse, confidence: 95, reason: 'Detected Greenhouse ATS application patterns.' };
  }
  if (text.includes('lever.co') || text.includes('jobs.lever.co') || text.includes('lever')) {
    return { platform: ATS_PROFILES.lever, confidence: 90, reason: 'Detected Lever job board parameters.' };
  }
  if (text.includes('taleo') || text.includes('oracle cloud') || text.includes('taleo.net')) {
    return { platform: ATS_PROFILES.taleo, confidence: 92, reason: 'Detected Oracle Taleo enterprise portal signatures.' };
  }
  if (text.includes('icims') || text.includes('icims.com') || text.includes('talent-cloud')) {
    return { platform: ATS_PROFILES.icims, confidence: 90, reason: 'Detected iCIMS Talent Cloud infrastructure markers.' };
  }
  if (text.includes('ashbyhq') || text.includes('ashby') || text.includes('jobs.ashby')) {
    return { platform: ATS_PROFILES.ashby, confidence: 94, reason: 'Detected Ashby modern ATS application routing.' };
  }
  if (text.includes('smartrecruiters') || text.includes('smrtr.io')) {
    return { platform: ATS_PROFILES.smartrecruiters, confidence: 92, reason: 'Detected SmartRecruiters job application system.' };
  }

  // Fallback to Standard Modern ATS (Greenhouse-like behavior)
  return {
    platform: ATS_PROFILES.greenhouse,
    confidence: 65,
    reason: 'Generic Job Posting format detected. Analyzed against universal modern ATS parsing criteria (Greenhouse / Workday standard).'
  };
}
