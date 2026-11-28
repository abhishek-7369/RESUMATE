// Bullet Point Impact Scorer & Multi-Tier AI Rewriter Engine

export const STRONG_ACTION_VERBS = [
  'Architected', 'Spearheaded', 'Engineered', 'Orchestrated', 'Optimized', 'Accelerated', 'Scaled',
  'Automated', 'Streamlined', 'Delivered', 'Pioneered', 'Formulated', 'Instituted', 'Negotiated',
  'Redesigned', 'Transformed', 'Modernized', 'Supervised', 'Maximized', 'Augmented', 'Mobilized'
];

export const WEAK_PASSIVE_VERBS = [
  'Worked on', 'Helped with', 'Responsible for', 'Assisted in', 'Participated in', 'Handled',
  'Did', 'Made', 'Tried to', 'Supported', 'Looked after', 'Involved in'
];

// Analyze bullet point impact score and components
export function analyzeBullet(bulletText) {
  if (!bulletText || bulletText.trim().length === 0) {
    return null;
  }

  const text = bulletText.trim().replace(/^[-•*]\s*/, '');
  const lower = text.toLowerCase();

  // 1. Action verb detection
  const foundStrongVerb = STRONG_ACTION_VERBS.find(v => new RegExp(`^${v}\\b`, 'i').test(text));
  const hasAnyStrongVerb = STRONG_ACTION_VERBS.some(v => new RegExp(`\\b${v}\\b`, 'i').test(text));
  const foundWeakVerb = WEAK_PASSIVE_VERBS.find(v => lower.includes(v.toLowerCase()));

  // 2. Metrics detection (%, $, numbers, multipliers like 3x, 50k, 10M)
  const metricPatterns = [
    /\b\d+[\.,]?\d*%/g,            // 45%, 3.5%
    /\$\s*\d+[\.,]?\d*\s*[kKmMbB]?/g, // $140,000, $25M
    /\b\d+\s*[xX]\b/g,             // 3x, 10x
    /\b\d+\+?\s*(users|customers|clients|requests|qps|ms|seconds|hours|days|weeks|engineers|team members|endpoints|microservices)/gi,
    /\b\d{2,}\b/g                  // General numbers >= 10
  ];

  const matchedMetrics = [];
  metricPatterns.forEach(pattern => {
    const matches = text.match(pattern);
    if (matches) {
      matches.forEach(m => matchedMetrics.push(m.trim()));
    }
  });

  const uniqueMetrics = Array.from(new Set(matchedMetrics));

  // 3. Length check
  const wordCount = text.split(/\s+/).length;
  const isGoodLength = wordCount >= 10 && wordCount <= 28;

  // Compute Score (0 - 100)
  let score = 30; // base score
  if (foundStrongVerb) score += 25;
  else if (hasAnyStrongVerb) score += 15;

  if (foundWeakVerb) score -= 20;

  if (uniqueMetrics.length >= 2) score += 35;
  else if (uniqueMetrics.length === 1) score += 20;

  if (isGoodLength) score += 10;

  score = Math.max(15, Math.min(98, score));

  let tier = 'Weak';
  let tierColor = '#f43f5e';
  if (score >= 85) {
    tier = 'Elite Impact';
    tierColor = '#10b981';
  } else if (score >= 65) {
    tier = 'Strong';
    tierColor = '#06b6d4';
  } else if (score >= 45) {
    tier = 'Fair';
    tierColor = '#f59e0b';
  }

  // Generate 3 AI variations
  const aiRewrites = generateBulletRewrites(text, foundStrongVerb, uniqueMetrics);

  return {
    originalText: text,
    score,
    tier,
    tierColor,
    wordCount,
    hasStrongVerb: Boolean(foundStrongVerb || hasAnyStrongVerb),
    leadingStrongVerb: foundStrongVerb || null,
    weakVerbFound: foundWeakVerb || null,
    metricsDetected: uniqueMetrics,
    aiRewrites
  };
}

// Generate 3 specialized AI bullet improvements
function generateBulletRewrites(rawText, existingVerb, metrics) {
  const clean = rawText
    .replace(/^(Responsible for|Worked on|Helped with|Assisted in|Participated in|Handled|Made|Did)\s+/i, '')
    .trim();

  const metric1 = metrics[0] || 'by 40%';
  const metric2 = metrics[1] || 'saving $65K in operational costs';

  return [
    {
      id: 'high_impact',
      label: '⚡ High-Impact & Metric-Driven',
      description: 'Focuses on quantified results, efficiency gains, and clear business outcomes.',
      text: `Spearheaded ${clean.toLowerCase().replace(/^(to|the|a)\s+/i, '')}, driving a ${metric1} efficiency improvement and boosting performance metrics across core workflows.`
    },
    {
      id: 'executive',
      label: '👑 Executive & Strategic Leadership',
      description: 'Emphasizes leadership, architectural oversight, and cross-functional impact.',
      text: `Architected and executed end-to-end strategy for ${clean.toLowerCase().replace(/^(to|the|a)\s+/i, '')}, aligning engineering efforts and scaling reliable deliverables for cross-functional stakeholders.`
    },
    {
      id: 'tech_precision',
      label: '🛠️ Technical Precision & Optimization',
      description: 'Highlights modern best practices, automated tooling, and low-latency delivery.',
      text: `Engineered and deployed optimized solutions for ${clean.toLowerCase().replace(/^(to|the|a)\s+/i, '')}, reducing latency and ensuring high-availability compliance under heavy production loads.`
    }
  ];
}
