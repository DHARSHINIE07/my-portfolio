// Single source of truth for all portfolio content.
// Update any text, links, or placeholder entries here without touching component code.

export const siteMeta = {
  brandName: 'Dharshinie P',
  brandMark: 'DP',
  tagline: 'Computer Science & Engineering Student',
  footerNote: 'Designed & built for Dharshinie P.',
};

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'contact', label: 'Contact' },
];

export const heroContent = {
  greeting: 'Hello, I am',
  name: 'Dharshinie P',
  role: 'Computer Science and Engineering Student',
  intro:
    "Pursuing a B.E. in Computer Science and Engineering at St. Joseph's Institute of Technology. Interested in software development, artificial intelligence, and emerging technologies.",
  ctaPrimary: {
    label: 'View Projects',
    targetId: 'projects',
  },
  ctaSecondary: {
    label: 'Contact Me',
    targetId: 'contact',
  },
  resumeButton: {
    label: 'Download Resume',
    href: '/resume.pdf',
    fileName: 'Dharshinie_P_Resume.pdf',
    placeholderHint: 'Placeholder PDF included at public/resume.pdf',
  },
  quickStatus: [
    'B.E. CSE Student',
    "St. Joseph's Institute of Technology",
    'CGPA 8.46 / 10',
  ],
};

export const aboutContent = {
  eyebrow: 'About Me',
  title: 'Building a Strong Foundation in Computing',
  subtitle:
    'Focused on continuous learning across programming, artificial intelligence, and modern software systems.',
  paragraphs: [
    "I am Dharshinie P, an undergraduate student pursuing a Bachelor of Engineering in Computer Science and Engineering at St. Joseph's Institute of Technology.",
    'I am passionate about software development, artificial intelligence, and emerging technologies, and I enjoy expanding my technical toolkit through hands-on coursework, hackathons, and industry-recognized certifications.',
  ],
  highlights: [
    {
      label: 'Degree',
      value: 'B.E. Computer Science & Engineering',
    },
    {
      label: 'Institution',
      value: "St. Joseph's Institute of Technology",
    },
    {
      label: 'Areas of Interest',
      value: 'Software Development, AI & Emerging Technologies',
    },
    {
      label: 'Academic Standing',
      value: 'CGPA 8.46 / 10',
    },
  ],
};

export const skillsContent = {
  eyebrow: 'Technical Skills',
  title: 'Languages & Core Technologies',
  subtitle:
    'Core programming languages, web fundamentals, and database technologies I work with.',
  items: [
    {
      id: 'c',
      name: 'C',
      category: 'Systems & Core Programming',
      description: 'Structured programming fundamentals, memory concepts, and problem solving.',
    },
    {
      id: 'java',
      name: 'Java',
      category: 'Object-Oriented Programming',
      description: 'Object-oriented design, data structures, and application development.',
    },
    {
      id: 'python',
      name: 'Python',
      category: 'Programming & AI',
      description: 'Scripting, data science foundations, and AI exploration.',
    },
    {
      id: 'html',
      name: 'HTML',
      category: 'Web Markup',
      description: 'Semantic document structure and accessible web page layouts.',
    },
    {
      id: 'css',
      name: 'CSS',
      category: 'Web Styling',
      description: 'Responsive layouts, Flexbox, Grid, and modern visual styling.',
    },
    {
      id: 'sql',
      name: 'SQL',
      category: 'Databases',
      description: 'Relational database querying, schema design, and data manipulation.',
    },
  ],
};

export const projectsContent = {
  eyebrow: 'Projects',
  title: 'Featured Work',
  subtitle: 'Projects showcasing applied learning and problem solving.',
  items: [
    {
      id: 'ai-health-record-translator',
      title: 'AI Health Record Translator',
      eventTag: 'VIT VMEDITHON 2.0',
      description:
        'An AI-powered application designed to simplify complex medical records into easy-to-understand language, making health information more accessible to users.',
      techStack: [
        'Python',
        'AI / NLP',
        'Frontend Stack (to be updated)',
      ],
      githubUrl: 'https://github.com/your-username/ai-health-record-translator',
      isGithubPlaceholder: true,
    },
  ],
};

export const hackathonsContent = {
  eyebrow: 'Hackathons',
  title: 'Hackathon Participation',
  subtitle: 'Collaborative building and rapid problem-solving experiences.',
  items: [
    {
      id: 'vit-vmedithon-2',
      name: 'VIT VMEDITHON 2.0',
      role: 'Team Lead & Participant',
      projectRef: 'AI Health Record Translator',
      todoNotice:
        'Developed an AI-powered solution to simplify complex medical records and improve patient understanding.',
      details: [
        'Problem Statement: Addressed the difficulty patients face in understanding complex medical terminology in healthcare records. Our solution, AI Health Record Translator, converts complicated medical information into simple, patient-friendly explanations to support better understanding and informed discussions with doctors.',
        'Team Collaboration & Technical Implementation: Led a team of five members during the 24-hour hackathon, coordinated task distribution based on individual strengths, and contributed to project execution. Implemented document and image text extraction using OCR, AI-powered simplification of medical terminology, and voice-based assistance. The interface included color-coded risk indicators to help users understand important medical information.',
        'Key Takeaways: Gained practical experience in AI-powered application development, problem-solving, teamwork, and time management. Learned to coordinate development under strict deadlines, integrate different technologies, and transform a real-world healthcare challenge into a practical solution.',
      ],
    },
  ],
};

export const certificationsContent = {
  eyebrow: 'Certifications',
  title: 'Courses & Credentials',
  subtitle:
    'Verified learning milestones across Python, Agentic AI, cybersecurity, networking, and Linux.',
  items: [
    {
      id: 'nptel-python-ds',
      title: 'Python for Data Science',
      issuer: 'NPTEL',
      category: 'Data Science',
      note: 'Credential ID / link: to be updated',
      isPlaceholder: false,
    },
    {
      id: 'oracle-agentic-ai',
      title: 'Agentic AI Foundation Associate',
      issuer: 'Oracle',
      category: 'Artificial Intelligence',
      note: 'Credential ID / link: to be updated',
      isPlaceholder: false,
    },
    {
      id: 'ibm-cybersecurity',
      title: 'Cybersecurity Fundamentals',
      issuer: 'IBM',
      category: 'Cybersecurity',
      note: 'Credential ID / link: to be updated',
      isPlaceholder: false,
    },
    {
      id: 'cisco-networking-cyber',
      title: 'Networking and Cybersecurity',
      issuer: 'Cisco',
      category: 'Networking & Security',
      note: 'Credential ID / link: to be updated',
      isPlaceholder: false,
    },
    {
      id: 'infosys-linux',
      title: 'Linux for Beginners',
      issuer: 'Infosys',
      category: 'Operating Systems',
      note: 'Credential ID / link: to be updated',
      isPlaceholder: false,
    },
    {
      id: 'cert-placeholder',
      title: 'Additional Certifications',
      issuer: 'Placeholder Card',
      category: 'Upcoming',
      note: 'Placeholder: Add future certifications, completion dates, and verification links in src/data/content.js.',
      isPlaceholder: true,
    },
  ],
};

export const experienceContent = {
  eyebrow: 'Experience',
  title: 'Industry Exposure',
  subtitle: 'Internship experience and practical workplace learning.',
  items: [
    {
      id: 'zuntra-digital-internship',
      role: 'Internship',
      company: 'Zuntra Digital Private Limited',
      duration: 'Dates: to be updated',
      statusBadge: 'To be updated',
      responsibilities: [
        'Responsibilities: to be updated with tasks, deliverables, and team workflows.',
        'Technologies and tools applied during the internship: to be updated.',
      ],
      learnings: [
        'Key learnings and outcomes from Zuntra Digital Private Limited: to be updated.',
      ],
    },
  ],
};

export const educationContent = {
  eyebrow: 'Education',
  title: 'Academic Background',
  subtitle: 'Formal computer science and engineering education.',
  items: [
    {
      id: 'sjit-be-cse',
      degree: 'B.E. Computer Science and Engineering',
      institution: "St. Joseph's Institute of Technology",
      cgpa: 'CGPA 8.46 / 10',
      duration: 'Duration: to be updated',
      note: 'Relevant coursework and academic highlights: to be updated.',
    },
  ],
};

export const contactContent = {
  eyebrow: 'Contact',
  title: 'Get In Touch',
  subtitle:
    'Feel free to reach out for software development opportunities, collaborations, or learning discussions.',
  directLinks: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/dharshinie-p-895677390',
      href: 'https://www.linkedin.com/in/dharshinie-p-895677390/',
      isPlaceholder: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/DHARSHINIE07',
      href: 'https://github.com/DHARSHINIE07',
      isPlaceholder: false,
    },
    {
      id: 'email',
      label: 'Email',
      value: 'your-email@example.com',
      href: 'mailto:your-email@example.com',
      isPlaceholder: true,
    },
  ],
  form: {
    heading: 'Send a Message',
    helperText:
      'Messages are sent via EmailJS using environment variables configured in .env.',
  },
};
