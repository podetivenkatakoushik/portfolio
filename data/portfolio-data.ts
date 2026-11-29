import { Code, Shield, Globe, Brain } from 'lucide-react';
import type {
  PersonalInfo,
  EducationItem,
  SkillCategory,
  ProjectItem,
  CertItem,
  AchievementItem,
  NavLink,
  SEOData,
} from '../types';

// ═══════════════════════════════════════════════════════════════
//  PERSONAL IDENTITY
// ═══════════════════════════════════════════════════════════════

export const PERSONAL: PersonalInfo = {
  name: { first: 'Koushik', last: 'Podeti' },
  title: 'Cybersecurity & AI Engineering',
  subtitle: 'B.Tech CSE (Cybersecurity) · VNR VJIET',
  heroTagline:
    'Passionate about the intersection of AI and Cybersecurity — building intelligent solutions that make digital systems safer and more resilient.',
  bio: [
    "Hi, I'm Koushik Podeti, a Computer Science and Engineering student specializing in Cybersecurity at VNR VJIET.",
    "I'm passionate about the intersection of Artificial Intelligence and Cybersecurity, with a strong interest in building intelligent solutions that make digital systems safer and more resilient.",
    'My interests span AI engineering, cybersecurity, network security, Linux, Python, and intelligent threat detection. I enjoy exploring emerging technologies, experimenting with practical tools and transforming technical ideas into real-world projects.',
    'My goal is to leverage AI to solve cybersecurity challenges through intelligent threat detection, security automation and innovative security solutions.',
  ],
  email: 'koushikpodeti@gmail.com',
  resumeUrl: '/koushik_resume.pdf',
  socials: {
    github: 'https://github.com/podetivenkatakoushik',
    linkedin: 'https://www.linkedin.com/in/koushik-podeti-2516a6375/',
    leetcode: 'https://leetcode.com/u/KOUSHIKPODETI/',
  },
};

// ═══════════════════════════════════════════════════════════════
//  EDUCATION
// ═══════════════════════════════════════════════════════════════

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech — Computer Science and Engineering',
    specialization: 'Cybersecurity',
    institution:
      'VNR Vignana Jyothi Institute of Engineering and Technology (VNR VJIET)',
    status: 'Currently in second year',
  },
];

// ═══════════════════════════════════════════════════════════════
//  TECHNICAL SKILLS
// ═══════════════════════════════════════════════════════════════

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Programming',
    skills: ['Python', 'C++', 'Java', 'JavaScript', 'TypeScript', 'SQL', 'Bash'],
    icon: Code,
  },
  {
    title: 'Cybersecurity & Networking',
    skills: [
      'Kali Linux',
      'Linux',
      'Nmap',
      'Wireshark',
      'Katana',
      'Netcat',
      'Socat',
      'OpenSSL',
      'Cisco Packet Tracer',
      'TCP/IP & Networking Fundamentals',
      'TryHackMe',
      'OverTheWire Bandit',
    ],
    icon: Shield,
  },
  {
    title: 'Development',
    skills: ['HTML5', 'CSS3', 'React', 'TypeScript', 'JavaScript', 'Git', 'GitHub'],
    icon: Globe,
  },
  {
    title: 'AI Engineering & Automation',
    skills: [
      'AI Agent Development',
      'LLM-powered Applications',
      'Prompt Engineering',
      'AI Workflow Automation',
      'n8n',
    ],
    icon: Brain,
  },
];

// ═══════════════════════════════════════════════════════════════
//  PROJECTS  (working prototypes & in-development)
// ═══════════════════════════════════════════════════════════════

export const PROJECTS: ProjectItem[] = [
  {
    title: 'DeadDrop',
    tagline: 'Secure File Exchange',
    domain: 'Security · Full Stack',
    status: 'Working Prototype',
    description:
      'A code-based temporary file-transfer application that allows users to transfer files between computers without requiring recipient login.',
    features: [
      'Automatically generated access codes',
      'Recipient can download files without logging in',
      '120-second download availability window',
      'AES-256 encryption for file security',
      'Automatic removal of temporary file data after 120 seconds',
    ],
    technologies: ['Java', 'Full Stack'],
  },
  {
    title: 'ClipMind',
    tagline: 'AI-Powered Second Brain',
    domain: 'AI · Productivity',
    status: 'In Development',
    description:
      'An AI-powered second brain designed to help users capture and manage copied content intelligently.',
    plannedFeatures: [
      'AI-powered content understanding',
      'On-device AI processing',
      'Privacy-focused design',
      'Office Kit integration',
    ],
  },
  {
    title: 'RoutineForge',
    tagline: 'AI Productivity Solution',
    domain: 'AI · Productivity',
    status: 'In Development',
    description:
      'An AI-powered productivity tool designed to help users build and maintain productive routines.',
  },
];

// ═══════════════════════════════════════════════════════════════
//  RESEARCH & INNOVATION  (concepts & research directions)
// ═══════════════════════════════════════════════════════════════

export const RESEARCH: ProjectItem[] = [
  {
    title: 'AI-Powered Healthcare Expenditure Prediction & Reduction',
    tagline: 'Healthcare meets AI',
    domain: 'AI · Healthcare',
    status: 'Concept',
    description:
      'A solution concept intended to estimate probable healthcare treatment and diagnostic costs, recommend nearby healthcare facilities, and provide information about public healthcare schemes and insurance coverage.',
    plannedFeatures: [
      'Healthcare cost estimation',
      'Nearby facility recommendations',
      'Public healthcare scheme information',
      'Insurance coverage guidance',
    ],
  },
  {
    title: 'Quantum-Inspired Cyber Threat Detection for Digital Signature Security',
    tagline: 'Post-Quantum Security Exploration',
    domain: 'Cybersecurity · Quantum Computing',
    status: 'Research Concept',
    description:
      'A research direction exploring quantum-inspired approaches to digital signature security and advanced cyber threat detection in a post-quantum computing landscape.',
    plannedFeatures: [
      'Digital signature security analysis',
      'Quantum-inspired threat detection approaches',
      'Post-quantum security exploration',
    ],
  },
];

// ═══════════════════════════════════════════════════════════════
//  CERTIFICATIONS
// ═══════════════════════════════════════════════════════════════

export const CERTIFICATIONS: CertItem[] = [
  {
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google',
    platform: 'Coursera',
    status: 'Completed',
  },
  {
    title: 'Vulnerability Scanning and Exploitation Boot Camp',
    issuer: 'DevTown',
    status: 'Completed',
  },
];

// ═══════════════════════════════════════════════════════════════
//  ACHIEVEMENTS & ACTIVITIES
// ═══════════════════════════════════════════════════════════════

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Top 100 — College Coding Competition',
    description: 'Placed in the top 100 in a college-level coding competition.',
    type: 'award',
  },
  {
    title: '150+ LeetCode Problems Solved',
    description:
      'Consistently solving algorithmic challenges to build strong problem-solving skills.',
    type: 'milestone',
    link: 'https://leetcode.com/u/KOUSHIKPODETI/',
  },
  {
    title: 'Smart India Hackathon',
    description:
      "Participated in India's largest hackathon, working on real-world problem statements.",
    type: 'participation',
  },
  {
    title: 'iQOO Hackathon',
    description: 'Participated in the iQOO-sponsored hackathon challenge.',
    type: 'participation',
  },
  {
    title: 'Tata Imagination Challenge',
    description:
      "Participated in the Tata Group's innovation and problem-solving challenge.",
    type: 'participation',
  },
  {
    title: 'Unstop Competitions',
    description:
      'Active participant in various technical competitions on the Unstop platform.',
    type: 'participation',
  },
  {
    title: 'Capture The Flag (CTF) Activities',
    description:
      'Engaged in cybersecurity CTF challenges to sharpen offensive and defensive security skills.',
    type: 'participation',
  },
];

// ═══════════════════════════════════════════════════════════════
//  NAVIGATION
// ═══════════════════════════════════════════════════════════════

export const NAV_LINKS: NavLink[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Research', href: '#research' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

// ═══════════════════════════════════════════════════════════════
//  SEO
// ═══════════════════════════════════════════════════════════════

export const SEO: SEOData = {
  title: 'Koushik Podeti | Cybersecurity & AI Engineering Portfolio',
  description:
    'Koushik Podeti is a cybersecurity student exploring AI engineering, intelligent threat detection, secure systems and innovative technology projects.',
  canonicalUrl: 'https://koushik-portfolio-site.vercel.app/',
  siteName: 'Koushik Podeti Portfolio',
};
