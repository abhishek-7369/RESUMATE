// Comprehensive ATS Scanner Engine with TF-IDF, Keyword Gap, and Searchability Audits

// Rich Hard & Soft Skills Taxonomy
export const HARD_SKILLS_DICT = [
  'React', 'Next.js', 'Vue.js', 'Angular', 'Svelte', 'TypeScript', 'JavaScript', 'Python', 'Java', 'C++', 'C#',
  'Go', 'Golang', 'Rust', 'Ruby', 'PHP', 'Swift', 'Kotlin', 'SQL', 'NoSQL', 'PostgreSQL', 'MySQL', 'MongoDB',
  'Redis', 'Elasticsearch', 'GraphQL', 'RESTful APIs', 'REST APIs', 'gRPC', 'WebSockets', 'HTML5', 'CSS3',
  'TailwindCSS', 'Redux', 'Zustand', 'Node.js', 'Express', 'NestJS', 'Django', 'FastAPI', 'Flask', 'Spring Boot',
  'Docker', 'Kubernetes', 'AWS', 'Amazon Web Services', 'Azure', 'Google Cloud', 'GCP', 'Terraform', 'CI/CD',
  'GitHub Actions', 'Jenkins', 'GitLab', 'Linux', 'Microservices', 'Distributed Systems', 'Serverless', 'OAuth2',
  'Jest', 'Cypress', 'Playwright', 'PyTorch', 'TensorFlow', 'Hugging Face', 'Transformers', 'LLMs', 'RAG',
  'LangChain', 'LlamaIndex', 'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Data Pipelines',
  'Snowflake', 'Apache Spark', 'Kafka', 'Airflow', 'Figma', 'PRDs', 'A/B Testing', 'Tableau', 'Mixpanel', 'Amplitude'
];

export const SOFT_SKILLS_DICT = [
  'Leadership', 'Cross-Functional Collaboration', 'Agile Methodologies', 'Scrum', 'Stakeholder Management',
  'Problem Solving', 'Critical Thinking', 'Mentorship', 'Strategic Planning', 'Project Management',
  'Communication Skills', 'Teamwork', 'Adaptability', 'Time Management', 'Conflict Resolution', 'Decision Making',
  'Customer Empathy', 'Negotiation', 'Analytical Mindset', 'Continuous Learning', 'Go-To-Market (GTM)'
];

// Helper: Tokenize and clean text
export function cleanTokens(text) {
  if (!text) return [];
  return text
    .toLowerCase()
    .replace(/[^\w\s\+\#\.\-]/g, ' ')
    .split(/\s+/)
    .filter(t => t.length > 1);
}

// Helper: Match term against text with boundary checks
export function termInText(term, text) {
  if (!term || !text) return false;
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(^|[^a-zA-Z0-9_#+])${escaped}([^a-zA-Z0-9_#+]|$)`, 'i');
  return regex.test(text);
}

// Count term occurrences
export function countTerm(term, text) {
  if (!term || !text) return 0;
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`(^|[^a-zA-Z0-9_#+])${escaped}([^a-zA-Z0-9_#+]|$)`, 'gi');
  const matches = text.match(regex);
  return matches ? matches.length : 0;
}

// Extract keywords found in JD
export function extractJdKeywords(jobDescription) {
  const jdHard = HARD_SKILLS_DICT.filter(skill => termInText(skill, jobDescription));
  const jdSoft = SOFT_SKILLS_DICT.filter(skill => termInText(skill, jobDescription));
  return { jdHard, jdSoft };
}

// Main ATS Scanner
export function runAtsScan(resumeText, jobDescription, jobTitle = '', companyName = '') {
  const resumeLower = resumeText.toLowerCase();
  const jdLower = jobDescription.toLowerCase();

  const { jdHard, jdSoft } = extractJdKeywords(jobDescription);

  // Fallback if JD is short or generic
  const targetHard = jdHard.length > 0 ? jdHard : HARD_SKILLS_DICT.slice(0, 10);
  const targetSoft = jdSoft.length > 0 ? jdSoft : SOFT_SKILLS_DICT.slice(0, 5);

  // Match Hard Skills
  const matchedHard = [];
  const missingHard = [];
  targetHard.forEach(skill => {
    const resumeCount = countTerm(skill, resumeText);
    const jdCount = countTerm(skill, jobDescription);
    if (resumeCount > 0) {
      matchedHard.push({ skill, resumeCount, jdCount });
    } else {
      missingHard.push({ skill, resumeCount: 0, jdCount });
    }
  });

  // Match Soft Skills
  const matchedSoft = [];
  const missingSoft = [];
  targetSoft.forEach(skill => {
    const resumeCount = countTerm(skill, resumeText);
    const jdCount = countTerm(skill, jobDescription);
    if (resumeCount > 0) {
      matchedSoft.push({ skill, resumeCount, jdCount });
    } else {
      missingSoft.push({ skill, resumeCount: 0, jdCount });
    }
  });

  // Score Computations
  const hardScore = targetHard.length > 0 ? Math.round((matchedHard.length / targetHard.length) * 100) : 75;
  const softScore = targetSoft.length > 0 ? Math.round((matchedSoft.length / targetSoft.length) * 100) : 80;

  // Searchability & Formatting Audit
  const searchabilityAudit = auditFormatting(resumeText);
  const formatScore = searchabilityAudit.score;

  // Weighted Overall ATS Score
  const overallScore = Math.min(
    99,
    Math.max(12, Math.round(hardScore * 0.50 + softScore * 0.25 + formatScore * 0.25))
  );

  return {
    scores: {
      overallScore,
      hardScore,
      softScore,
      formatScore
    },
    hardSkills: {
      matched: matchedHard,
      missing: missingHard,
      totalCount: targetHard.length
    },
    softSkills: {
      matched: matchedSoft,
      missing: missingSoft,
      totalCount: targetSoft.length
    },
    searchability: searchabilityAudit,
    jobMeta: {
      jobTitle: jobTitle || 'Target Position',
      companyName: companyName || 'Target Company',
      jdWordCount: cleanTokens(jobDescription).length,
      resumeWordCount: cleanTokens(resumeText).length
    }
  };
}

// Formatting and searchability audit
export function auditFormatting(resumeText) {
  const checks = [];
  let points = 0;
  const maxPoints = 6;

  // 1. Email Check
  const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/;
  const hasEmail = emailRegex.test(resumeText);
  checks.push({
    id: 'email',
    title: 'Professional Email Address',
    status: hasEmail ? 'pass' : 'fail',
    detail: hasEmail ? 'Valid email format detected.' : 'Missing or unparseable email address.'
  });
  if (hasEmail) points++;

  // 2. Phone Check
  const phoneRegex = /(\+?\d{1,3}[-.\s]?)?(\(?\d{3}\)?[-.\s]?)?\d{3}[-.\s]?\d{4}/;
  const hasPhone = phoneRegex.test(resumeText);
  checks.push({
    id: 'phone',
    title: 'Phone Number',
    status: hasPhone ? 'pass' : 'fail',
    detail: hasPhone ? 'Valid contact number found.' : 'Missing contact phone number.'
  });
  if (hasPhone) points++;

  // 3. LinkedIn / Web Presence Check
  const linkedinRegex = /(linkedin\.com\/in\/|github\.com\/|[a-zA-Z0-9-]+\.(io|dev|com|me))/i;
  const hasPortfolio = linkedinRegex.test(resumeText);
  checks.push({
    id: 'links',
    title: 'LinkedIn / Portfolio Links',
    status: hasPortfolio ? 'pass' : 'warn',
    detail: hasPortfolio ? 'Online profile/portfolio URL present.' : 'Add your LinkedIn or GitHub profile link.'
  });
  if (hasPortfolio) points++;

  // 4. Standard Headings Check
  const headings = ['experience', 'work experience', 'education', 'skills', 'summary', 'projects'];
  const matchedHeadings = headings.filter(h => termInText(h, resumeText));
  const hasGoodHeadings = matchedHeadings.length >= 3;
  checks.push({
    id: 'headings',
    title: 'Standard ATS Section Headings',
    status: hasGoodHeadings ? 'pass' : 'fail',
    detail: hasGoodHeadings 
      ? `Found standard sections (${matchedHeadings.slice(0, 3).join(', ')}).`
      : 'Use standard headings like EXPERIENCE, EDUCATION, and SKILLS.'
  });
  if (hasGoodHeadings) points++;

  // 5. Quantifiable Metrics Check ($, %, numbers)
  const metricRegex = /(\d+[\.,]?\d*\s*(%|\$|M|k|x|users|customers|hours|days|weeks|fte))/gi;
  const metricMatches = resumeText.match(metricRegex) || [];
  const hasMetrics = metricMatches.length >= 3;
  checks.push({
    id: 'metrics',
    title: 'Quantifiable Metrics & Impact',
    status: hasMetrics ? 'pass' : 'warn',
    detail: hasMetrics 
      ? `Detected ${metricMatches.length} measurable metrics (%, $, scale).`
      : 'Strengthen bullet points with quantified results (e.g. "+35% revenue", "reduced latency by 40%").'
  });
  if (hasMetrics) points++;

  // 6. Word Count Check (Ideal: 350 - 900 words)
  const words = cleanTokens(resumeText).length;
  const wordStatus = words >= 300 && words <= 1100 ? 'pass' : (words < 200 ? 'fail' : 'warn');
  checks.push({
    id: 'length',
    title: 'Word Count & Density',
    status: wordStatus,
    detail: `Current word count is ${words} words (Optimal: 400 - 850 words).`
  });
  if (wordStatus === 'pass') points++;

  const score = Math.round((points / maxPoints) * 100);

  return {
    score,
    passedCount: points,
    totalCount: maxPoints,
    checks
  };
}
