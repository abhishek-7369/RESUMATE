// AI-Powered Tailored Cover Letter Generator

export const COVER_LETTER_TONES = [
  { id: 'professional', label: '💼 Professional & Direct', desc: 'Crisp, structured, respectful, and authoritative tone suitable for enterprise.' },
  { id: 'energetic', label: '🚀 Energetic & High-Drive', desc: 'Passionate, dynamic, and culture-focused tone ideal for fast-growing startups.' },
  { id: 'executive', label: '👑 Executive & Strategic', desc: 'High-level visionary perspective emphasizing leadership, ROI, and roadmap delivery.' },
  { id: 'creative', label: '🎨 Creative & Storytelling', desc: 'Engaging narrative highlighting problem-solving flair and innovation.' }
];

export function generateCoverLetter({
  candidateName = 'Alex Rivera',
  candidateEmail = 'alex.rivera@devmail.io',
  candidatePhone = '(555) 382-9910',
  jobTitle = 'Senior Full Stack Engineer',
  companyName = 'CloudScale AI',
  jobDescription = '',
  resumeHighlights = '',
  tone = 'professional'
}) {
  const dateStr = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  const skillsMatch = (jobDescription.match(/(React|TypeScript|Python|Next\.js|Node\.js|AWS|GraphQL|PostgreSQL|Docker|Kubernetes|Product Roadmap|Agile|SQL)/gi) || [])
    .slice(0, 4)
    .join(', ');

  const primarySkill = skillsMatch ? skillsMatch.split(',')[0] : 'Full Stack Engineering';

  let greeting = `Dear Hiring Team at ${companyName},`;
  let opening = '';
  let body1 = '';
  let body2 = '';
  let closing = '';

  switch (tone) {
    case 'energetic':
      opening = `I was thrilled to see the opening for the ${jobTitle} role at ${companyName}. As someone who thrives at the intersection of high-velocity execution and modern product development, I have long admired how ${companyName} is innovating in this space. I am eager to bring my deep expertise in ${primarySkill || 'modern software architecture'} to accelerate your mission.`;
      body1 = `Throughout my career, I have specialized in turning ambitious product goals into robust, high-performance systems. In my recent engagements, I spearheaded major architectural transformations, reduced system latency by over 45%, and scaled platforms to support millions of active users. Bridging complex technical challenges with clean execution is where I do my best work.`;
      body2 = `Looking at the requirements for ${companyName}, I noticed a strong emphasis on ${skillsMatch || 'scalable distributed architectures and collaborative agility'}. My background aligns seamlessly with this mandate—from optimizing deployment pipelines to building resilient, user-centric interfaces that scale reliably.`;
      closing = `I would welcome the opportunity to discuss how my technical skills and energetic problem-solving can deliver immediate value to ${companyName}. Thank you for your time, consideration, and energy!`;
      break;

    case 'executive':
      opening = `Please accept this letter as an expression of high interest in the ${jobTitle} position with ${companyName}. With extensive experience orchestrating enterprise-scale initiatives and leading high-performing technical teams, I am confident in my capacity to deliver measurable impact toward ${companyName}'s strategic roadmap.`;
      body1 = `My track record is grounded in aligning high-level business objectives with disciplined technical execution. I have successfully scaled mission-critical systems, optimized multi-million dollar compute budgets, and instituted agile engineering standards that accelerated delivery cycles by over 50%.`;
      body2 = `Your posting highlights critical priorities surrounding ${skillsMatch || 'strategic scalability, cross-functional collaboration, and technical governance'}. I bring a proven methodology for building durable organizational foundations, mentoring senior talent, and driving operational excellence at scale.`;
      closing = `I look forward to discussing how my strategic vision and operational leadership will support ${companyName}'s continued growth. Thank you for your review and executive consideration.`;
      break;

    case 'creative':
      opening = `Great software is not just about writing code—it's about crafting seamless experiences and solving real-world puzzles with elegance. That is why the ${jobTitle} opening at ${companyName} immediately resonated with me.`;
      body1 = `My journey as an engineer and builder has always centered around curiosity and relentless optimization. Whether redesigning critical microservices to withstand 45,000 requests/sec or creating frictionless user workflows that delight thousands of users daily, I approach every challenge with creativity and architectural rigor.`;
      body2 = `I am especially energized by ${companyName}'s emphasis on ${skillsMatch || 'innovative architectures and collaborative velocity'}. I look forward to bringing a blend of technical mastery, proactive problem-solving, and continuous learning to your team.`;
      closing = `I would love the opportunity to connect and share more about how my background and enthusiasm can contribute to the innovative work happening at ${companyName}. Thank you for your time and consideration.`;
      break;

    case 'professional':
    default:
      opening = `I am writing to express my strong enthusiasm for the ${jobTitle} position at ${companyName}. With a robust background in software architecture, scalable web systems, and high-impact technical delivery, I am eager to contribute effectively to your engineering organization.`;
      body1 = `In my recent roles, I have designed and deployed distributed applications that achieved 99.99% uptime SLAs while scaling to support millions of monthly active users. My work focused extensively on ${skillsMatch || 'full-stack scalability, database query optimization, and CI/CD automation'}, consistently resulting in reduced operating overhead and faster time-to-market.`;
      body2 = `Given ${companyName}'s focus on high-performance execution and scalable engineering standards, I am confident that my technical skills, collaborative mindset, and commitment to code quality will allow me to hit the ground running and make an immediate impact on your upcoming milestones.`;
      closing = `Thank you for your time and consideration. I welcome the opportunity to speak with you further regarding how my qualifications align with the goals of ${companyName}.`;
      break;
  }

  const signoff = tone === 'energetic' ? 'Warmly and best regards,' : (tone === 'executive' ? 'Respectfully submitted,' : 'Sincerely,');

  return {
    candidateHeader: `${candidateName}\n${candidateEmail} | ${candidatePhone}`,
    dateStr,
    recipientHeader: `Hiring Manager\n${companyName}\nTalent Acquisition & Engineering Department`,
    greeting,
    paragraphs: [opening, body1, body2, closing],
    signoff,
    signature: candidateName,
    fullText: `${candidateName}
${candidateEmail} | ${candidatePhone}

${dateStr}

Hiring Manager
${companyName}

${greeting}

${opening}

${body1}

${body2}

${closing}

${signoff}
${candidateName}`
  };
}
