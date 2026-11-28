// AI Mock Interview Simulator Engine with STAR Feedback & Web Speech API Helpers

export const INTERVIEW_ROLES = [
  {
    id: 'swe',
    name: 'Full Stack / Software Engineer',
    questions: [
      {
        id: 'swe_1',
        category: 'System Design & Scalability',
        question: 'Describe a time when you designed or refactored a high-throughput distributed system. What trade-offs did you make between consistency and latency?',
        hints: ['Mention CAP theorem trade-offs', 'Explain database caching (e.g. Redis)', 'Quantify request volume and latency reduction']
      },
      {
        id: 'swe_2',
        category: 'Debugging & Performance',
        question: 'Tell me about the most difficult production bug you diagnosed. How did you identify the root cause and ensure it would not recur?',
        hints: ['Discuss APM logs, metrics, or profiling', 'Walk through the root-cause analysis', 'Explain preventative CI/CD or automated testing']
      },
      {
        id: 'swe_3',
        category: 'Agile & Collaboration',
        question: 'How do you handle technical disagreements during code reviews or architectural RFC debates with other senior engineers?',
        hints: ['Highlight objective benchmarks', 'Explain consensus building', 'Show focus on team velocity and clean code']
      }
    ]
  },
  {
    id: 'pm',
    name: 'Product Manager / Lead',
    questions: [
      {
        id: 'pm_1',
        category: 'Product Strategy & GTM',
        question: 'How do you prioritize competing feature requests from enterprise sales versus technical debt from your engineering leads?',
        hints: ['Mention RICE / MoSCoW frameworks', 'Discuss customer ROI vs platform stability', 'Explain stakeholder communication']
      },
      {
        id: 'pm_2',
        category: 'Execution & Experimentation',
        question: 'Walk me through a product launch that did not meet initial KPI targets. What metrics did you evaluate, and how did you pivot?',
        hints: ['Highlight post-launch cohort analytics', 'Show customer discovery interview insights', 'Share data-driven iteration']
      }
    ]
  },
  {
    id: 'ai_ml',
    name: 'Machine Learning / AI Engineer',
    questions: [
      {
        id: 'ml_1',
        category: 'Model Architecture & RAG',
        question: 'How do you address LLM hallucinations and latency bottlenecks in an enterprise Retrieval-Augmented Generation (RAG) pipeline?',
        hints: ['Discuss chunking strategies & vector search', 'Explain re-ranking and prompt guardrails', 'Quantify P99 latency & evaluation metrics']
      },
      {
        id: 'ml_2',
        category: 'MLOps & Deployment',
        question: 'Describe how you monitor model drift and data quality in high-throughput production inference systems.',
        hints: ['Mention PSI / drift detection', 'Explain automated retraining triggers', 'Highlight fallback fallback heuristics']
      }
    ]
  },
  {
    id: 'behavioral',
    name: 'Executive & Behavioral (All Roles)',
    questions: [
      {
        id: 'beh_1',
        category: 'Leadership & Conflict',
        question: 'Tell me about a high-stakes project with an unrealistic deadline. How did you manage scope, team morale, and executive expectations?',
        hints: ['Use clear STAR structure', 'Explain ruthless prioritization', 'Highlight delivered business outcome']
      },
      {
        id: 'beh_2',
        category: 'Failure & Growth',
        question: 'Describe a significant professional failure or miscalculation. What was the impact, and what permanent lessons did you adopt?',
        hints: ['Take full accountability', 'Focus on the turnaround and learning', 'Demonstrate growth mindset']
      }
    ]
  }
];

// Evaluate user response using STAR heuristic framework
export function evaluateInterviewAnswer(answerText, question) {
  if (!answerText || answerText.trim().length < 15) {
    return {
      overallScore: 35,
      starBreakdown: {
        situation: { score: 40, feedback: 'Provide clearer context and background details.' },
        task: { score: 30, feedback: 'Clearly specify the exact goal or responsibility assigned to you.' },
        action: { score: 40, feedback: 'Elaborate on the specific actions, tools, and decisions you executed.' },
        result: { score: 30, feedback: 'Add measurable outcomes (percentages, dollars, or time saved).' }
      },
      strengths: ['Addressed the topic prompt directly.'],
      growthAreas: ['Response is too brief for a standard technical or behavioral interview.', 'Incorporate measurable metrics and concrete details.'],
      metricFound: false
    };
  }

  const words = answerText.split(/\s+/).length;
  const lower = answerText.toLowerCase();

  // Metrics detection
  const hasNumbers = /\b\d+[\.,]?\d*(%|\$|M|k|x|users|days|weeks|ms)?/i.test(answerText);
  const hasActionWords = /(built|developed|designed|spearheaded|architected|implemented|led|orchestrated|reduced|optimized|created|solved)/i.test(answerText);
  const hasSituationWords = /(when|during|while|at|project|company|team|challenge|problem)/i.test(answerText);
  const hasOutcomeWords = /(resulted|achieved|improved|increased|decreased|saved|delivered|succeeded|outcome)/i.test(answerText);

  let sitScore = hasSituationWords ? 85 : 60;
  let taskScore = words > 35 ? 80 : 55;
  let actScore = hasActionWords ? 90 : 65;
  let resScore = hasOutcomeWords || hasNumbers ? 92 : 58;

  if (words < 30) {
    sitScore -= 20;
    actScore -= 20;
    resScore -= 25;
  }

  const overallScore = Math.round((sitScore + taskScore + actScore + resScore) / 4);

  const strengths = [];
  const growthAreas = [];

  if (hasActionWords) strengths.push('Strong use of proactive first-person action verbs.');
  if (hasNumbers) strengths.push('Excellent inclusion of quantifiable business metrics & impact.');
  if (words >= 50) strengths.push('Well-developed narrative with sufficient depth.');

  if (!hasNumbers) growthAreas.push('Quantify your outcome (e.g. mention % improvement, time saved, or revenue impact).');
  if (!hasOutcomeWords) growthAreas.push('Conclude with a punchy Result statement summarizing the long-term benefit to the team or business.');
  if (words < 40) growthAreas.push('Expand on the technical or strategic hurdles you overcame during the Action phase.');

  return {
    overallScore,
    starBreakdown: {
      situation: {
        score: sitScore,
        feedback: sitScore >= 80 ? 'Crisp context setting.' : 'Provide clearer baseline problem details.'
      },
      task: {
        score: taskScore,
        feedback: taskScore >= 80 ? 'Clear ownership identified.' : 'Specify your exact individual responsibility.'
      },
      action: {
        score: actScore,
        feedback: actScore >= 80 ? 'Great focus on tools and actions.' : 'Clarify the exact steps and trade-offs you made.'
      },
      result: {
        score: resScore,
        feedback: resScore >= 80 ? 'Strong, measurable conclusion.' : 'Add quantified metrics or business impact.'
      }
    },
    strengths: strengths.length > 0 ? strengths : ['Clear communication.'],
    growthAreas: growthAreas.length > 0 ? growthAreas : ['Solid overall STAR structure!'],
    metricFound: hasNumbers
  };
}

// Web Speech API Text-to-Speech synthesizer
export function speakQuestion(text, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('Speech synthesis not supported in this environment');
    if (onEnd) onEnd();
    return null;
  }

  window.speechSynthesis.cancel(); // cancel previous

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = 0.95;
  utterance.pitch = 1.0;

  // Try to find a good English voice
  const voices = window.speechSynthesis.getVoices();
  const naturalVoice = voices.find(v => (v.name.includes('Google') || v.name.includes('Natural') || v.name.includes('Samantha') || v.name.includes('English')) && v.lang.startsWith('en'));
  if (naturalVoice) {
    utterance.voice = naturalVoice;
  }

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = onEnd;
  }

  window.speechSynthesis.speak(utterance);
  return utterance;
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
