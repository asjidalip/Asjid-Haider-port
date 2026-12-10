export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  track: 'Cybersecurity' | 'Web Development' | 'Professional Practice';
  highlights: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  technologies: string[];
  coverageAreas: string[];
  architectureHighlights: {
    label: string;
    detail: string;
  }[];
  visualType: 'playwright' | 'realtime-chat';
  githubUrl: string;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
  focusNote: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period?: string;
  category: 'Cybersecurity & SOC' | 'Networking' | 'Development';
}

export interface DisciplinePreview {
  id: 'security' | 'testing' | 'development';
  label: string;
  heading: string;
  summary: string;
  toolkit: string[];
  workflowSteps: {
    step: string;
    title: string;
    detail: string;
  }[];
}

export const PROFILE = {
  name: 'Asjid Haider',
  location: 'Karachi, Pakistan',
  phone: '0306-3082844',
  email: 'asjidalip@gmail.com',
  githubUrl: 'https://github.com/asjidalip',
  githubHandle: 'github.com/asjidalip',
  linkedinUrl: 'https://www.linkedin.com/in/asjidhaider/',
  linkedinHandle: 'linkedin.com/in/asjidhaider',
  resumePdfPath: '/assets/aistudio/Asjid_Haider_Resume_b5de3dff.pdf',
  headline: 'Securing systems, automating quality, and building reliable web software.',
  kicker: 'B.S. Computer Science · Junior Cybersecurity, SOC & QA Automation',
  summary:
    'Computer Science student with hands-on experience in Frontend Development, Software Testing, Automation Testing, Networking, and Cybersecurity. Skilled in HTML, CSS, JavaScript, React.js, Node.js, Playwright, Python, Nmap, and Wireshark — focused on Junior Cybersecurity, SOC Analyst, and Software Testing roles.',
  languages: ['English', 'Urdu'],
};

export const KEY_METRICS = [
  {
    value: '3',
    label: 'Internships Completed',
    context: 'ISPR · XPACE · Arch Technologies',
  },
  {
    value: '8',
    label: 'Verified Credentials',
    context: 'NAVTTC CEH/CHFI · Google · Cisco · Zynex',
  },
  {
    value: '2027',
    label: 'B.S. Computer Science',
    context: 'Mohammad Ali Jinnah University',
  },
  {
    value: '2',
    label: 'Working Languages',
    context: 'English · Urdu',
  },
];

export const DISCIPLINE_PREVIEWS: DisciplinePreview[] = [
  {
    id: 'security',
    label: 'Cybersecurity & SOC',
    heading: 'Network Inspection & Vulnerability Assessment',
    summary:
      'Hands-on training across reconnaissance, packet analysis, and Security Operations Center fundamentals backed by CEH/CHFI and Cisco coursework.',
    toolkit: ['Nmap', 'Wireshark', 'Kali Linux', 'Vulnerability Assessment'],
    workflowSteps: [
      {
        step: '01',
        title: 'Network Discovery',
        detail: 'Host enumeration, port scanning, and service fingerprinting with Nmap.',
      },
      {
        step: '02',
        title: 'Packet & Traffic Analysis',
        detail: 'Deep protocol inspection and anomaly triage using Wireshark.',
      },
      {
        step: '03',
        title: 'Risk & SOC Reporting',
        detail: 'Structured vulnerability assessment and security best-practice remediation.',
      },
    ],
  },
  {
    id: 'testing',
    label: 'QA & Playwright',
    heading: 'Page Object Model & Cross-Browser Automation',
    summary:
      'End-to-end web UI automation engineered with Playwright, modular Page Objects, external JSON fixtures, and Allure test reporting.',
    toolkit: ['Playwright', 'JavaScript', 'POM', 'JSON', 'Allure'],
    workflowSteps: [
      {
        step: '01',
        title: 'Modular Page Objects',
        detail: 'Decoupled page selectors and user actions for maintainable UI suites.',
      },
      {
        step: '02',
        title: 'Data-Driven Fixtures',
        detail: 'JSON test datasets paired with setup/teardown hooks across user flows.',
      },
      {
        step: '03',
        title: 'Evidence & Reporting',
        detail: 'Automated failure screenshots, Allure reports, and cross-browser runs.',
      },
    ],
  },
  {
    id: 'development',
    label: 'Frontend & Node.js',
    heading: 'Responsive Interfaces & Client-Server Apps',
    summary:
      'Full-cycle web implementation connecting responsive React.js user interfaces with structured Node.js backend services.',
    toolkit: ['React.js', 'Node.js', 'JavaScript', 'HTML / CSS', 'SQL'],
    workflowSteps: [
      {
        step: '01',
        title: 'Component Architecture',
        detail: 'Interactive React.js interfaces built with semantic HTML and modern CSS.',
      },
      {
        step: '02',
        title: 'Backend Messaging',
        detail: 'Client-server communication handled via Node.js event and API layers.',
      },
      {
        step: '03',
        title: 'Versioned Delivery',
        detail: 'Clean Git workflows and deadline-driven team collaboration.',
      },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ispr',
    role: 'ISPR Internship Program',
    organization: 'Inter Services Public Relations',
    period: '29 Jul 2026 – 04 Sep 2026',
    track: 'Professional Practice',
    highlights: [
      'Successfully completed the ISPR Internship Program.',
      'Gained exposure to professional practices, organizational communication, and workplace activities.',
    ],
  },
  {
    id: 'xpace',
    role: 'Web Development Intern',
    organization: 'XPACE Technologies Pvt. Ltd.',
    period: 'Jul 2025 – Sep 2025',
    track: 'Web Development',
    highlights: [
      'Completed a three-month internship focused on Web Development.',
      'Applied web development knowledge to practical project tasks and worked effectively both independently and as part of a team.',
      'Delivered assigned tasks with attention to quality, deadlines, and professional standards.',
    ],
  },
  {
    id: 'arch',
    role: 'Cyber Security Intern',
    organization: 'Arch Technologies',
    period: 'Feb 2025 – Mar 2025',
    track: 'Cybersecurity',
    highlights: [
      'Completed a two-month Cyber Security Internship with hands-on exposure to cybersecurity practices and real-world tasks.',
      'Assisted in security-related projects while applying industry best practices.',
      'Enhanced technical, analytical, problem-solving, and teamwork skills.',
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'playwright-automation',
    title: 'Playwright Automation Testing — Automation Exercise',
    subtitle: 'End-to-End E-Commerce Test Suite',
    category: 'Software Testing · Web UI Automation',
    summary:
      'Automated the Automation Exercise e-commerce practice website using Playwright and JavaScript, covering end-to-end shopping, authentication, and validation workflows with maintainable architecture.',
    technologies: ['Playwright', 'JavaScript', 'Node.js', 'POM', 'JSON', 'Allure'],
    coverageAreas: [
      'User authentication & signup/login verification',
      'Product search, category filtering & product details',
      'Shopping cart workflows & form validations',
      'Contact form & subscription assertions',
    ],
    architectureHighlights: [
      {
        label: 'Page Object Model (POM)',
        detail: 'Separated page locators and interaction methods from test specs for clean reuse.',
      },
      {
        label: 'Fixtures, Hooks & JSON Data',
        detail: 'Parameterized test cases using external JSON payloads and lifecycle hooks.',
      },
      {
        label: 'Reporting & Cross-Browser Runs',
        detail: 'Captured diagnostic screenshots and generated structured Allure execution reports across browsers.',
      },
    ],
    visualType: 'playwright',
    githubUrl: 'https://github.com/asjidalip',
  },
  {
    id: 'realtime-chat',
    title: 'Real-Time Chat Application',
    subtitle: 'Full-Stack Client-Server Messaging',
    category: 'Frontend & Backend Development',
    summary:
      'Built a real-time chat application pairing a responsive React.js frontend with a Node.js backend, engineered around low-friction client-server communication and clean message state synchronization.',
    technologies: ['React.js', 'Node.js', 'JavaScript'],
    coverageAreas: [
      'Interactive React.js messaging interface',
      'Bidirectional client-server event flow',
      'Responsive layout across desktop and mobile viewports',
      'Structured component and state management',
    ],
    architectureHighlights: [
      {
        label: 'React.js Client Layer',
        detail: 'Responsive chat feed, message composer, and live UI updates without full-page reloads.',
      },
      {
        label: 'Node.js Server Layer',
        detail: 'Managed active client connections and relayed payloads reliably between connected sessions.',
      },
      {
        label: 'Responsive User Experience',
        detail: 'Designed layout ergonomics for seamless use on both desktop and mobile viewports.',
      },
    ],
    visualType: 'realtime-chat',
    githubUrl: 'https://github.com/asjidalip',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'cybersecurity',
    category: 'Cybersecurity & Networking',
    items: ['Nmap', 'Wireshark', 'Kali Linux', 'Vulnerability Assessment', 'Security Fundamentals'],
    focusNote: 'Packet inspection, port scanning, and security posture analysis.',
  },
  {
    id: 'testing',
    category: 'Testing & Automation',
    items: ['Playwright', 'Manual Testing', 'Web UI Automation', 'Automation Testing', 'POM', 'Allure'],
    focusNote: 'Maintainable end-to-end test frameworks and validation coverage.',
  },
  {
    id: 'programming',
    category: 'Programming & Backend',
    items: ['Python', 'JavaScript', 'SQL', 'Node.js'],
    focusNote: 'Scripting, database querying, and server-side application logic.',
  },
  {
    id: 'frontend',
    category: 'Frontend Development',
    items: ['HTML', 'CSS', 'React.js'],
    focusNote: 'Accessible, responsive interfaces with modular component structure.',
  },
  {
    id: 'workflow',
    category: 'Tooling & Core Practices',
    items: ['Git', 'JSON', 'Problem Solving'],
    focusNote: 'Version control, structured data handling, and analytical debugging.',
  },
];

export const EDUCATION = {
  degree: 'Bachelor of Science in Computer Science',
  institution: 'Mohammad Ali Jinnah University, Karachi',
  period: '2023 – Expected 2027',
};

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'navttc-ceh-chfi',
    title: 'NAVTTC — Cyber Security (CEH, CHFI)',
    issuer: 'Mohammad Ali Jinnah University',
    period: 'Sep 2025 – Dec 2025',
    category: 'Cybersecurity & SOC',
  },
  {
    id: 'zynex-soc',
    title: 'SOC (Security Operations Center)',
    issuer: 'Zynex Solutions',
    category: 'Cybersecurity & SOC',
  },
  {
    id: 'google-cybersecurity',
    title: 'Foundations of Cybersecurity',
    issuer: 'Google / Coursera',
    category: 'Cybersecurity & SOC',
  },
  {
    id: 'cisco-intro-cyber',
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
    category: 'Cybersecurity & SOC',
  },
  {
    id: 'hex-cyber',
    title: 'Cyber Security (Internship Certificate)',
    issuer: 'Hex Softwares Pvt. Ltd.',
    category: 'Cybersecurity & SOC',
  },
  {
    id: 'cisco-networking',
    title: 'Networking Basics',
    issuer: 'Cisco Networking Academy',
    category: 'Networking',
  },
  {
    id: 'decodelabs-python',
    title: 'Python Programming (Virtual Internship Program)',
    issuer: 'DecodeLabs',
    category: 'Development',
  },
  {
    id: 'coursera-frontend',
    title: 'Frontend Development',
    issuer: 'Coursera',
    category: 'Development',
  },
];
