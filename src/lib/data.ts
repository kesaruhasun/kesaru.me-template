
import type { NavLink, Project, SkillCategory, TimelineItem, SocialLink } from '@/types';
import { Github, Twitter, Linkedin, Instagram, Facebook, Code } from 'lucide-react';

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/ventures', label: 'Projects' },
  { href: '/chronicles', label: 'Blog' },
  { href: '/jokes', label: 'Jokes' },
  { href: '/about', label: 'About' },
  { href: '/beacon', label: 'Contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 'tekkeys-v1',
    title: 'Tekkeys: Building the Future, Guiding the Present',
    description: 'A dual-mission company focused on building specialized AI Agentic Systems and operating as an AI Automation Agency to help businesses integrate advanced solutions.',
    technologies: ['AI', 'Automation', 'Consulting'],
    link: 'https://tekkeys.com',
    articleLink: '/chronicles/the-tekkeys-story',
    imagePlaceholderId: 'tekkeys-cover',
  },
  {
    id: 'autopost-v1',
    title: 'AutoPost: The First God in the Pantheon',
    description: 'An end-to-end AI Agentic System that automates the entire content workflow, from raw idea to multi-platform deployment, with a focus on Low-Resource Languages.',
    technologies: ['AI Agent', 'Multimodal AI', 'Automation'],
    link: 'https://autopost.tekkeys.com',
    articleLink: '/chronicles/autopost-the-first-god',
    imagePlaceholderId: 'autopost-cover',
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['Python', 'Java', 'JavaScript', 'TypeScript', 'PHP', 'HTML/CSS'],
  },
  {
    title: 'Frameworks & Tools',
    skills: ['React', 'Node.js', 'Next.js', 'MERN Stack', 'Selenium', 'Git & GitHub'],
  },
  {
    title: 'Expertise',
    skills: ['GenAI', 'Machine Learning', 'Automation', 'Problem Solving', 'Linux/Terminal', 'DevOps'],
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    date: 'Aug 2025 - Present',
    title: 'Co-founder / CEO / Chief AI Officer',
    subtitle: '<a href="https://tekkeys.com" target="_blank" rel="noopener noreferrer">Tekkeys</a> (Pvt) Ltd',
    description: 'The role of Kesaru Hasun is to drive the executive and strategic vision for <a href="https://tekkeys.com" target="_blank" rel="noopener noreferrer">Tekkeys</a>, securing its foundational credibility and partnerships while directing the development and monetization of the specialized <a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost AI Agentic System</a>.',
  },
  {
    date: 'May 2024 - Aug 2025',
    title: 'Freelance Software Developer',
    subtitle: 'Remote',
    description: 'Focusing on UI modifications and building applications like barcode readers. I also work on personal projects, such as a fully automated system for social media content creation and posting, where AI handles everything from research to posting with my final consent.',
  },
  {
    date: 'Apr 2024 - May 2025',
    title: 'IT Support Executive',
    subtitle: 'NameBirth (Pvt) Ltd (<a href="https://register.lk" target="_blank" rel="noopener noreferrer">register.lk</a>)',
    description: 'Provided on-site IT support, managed technical issues, and contributed to maintaining the company\'s infrastructure at <a href="https://register.lk" target="_blank" rel="noopener noreferrer">register.lk</a>.',
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    date: 'Ongoing',
    title: 'BSc (Hons) in Information Technology - AI Specialization',
    subtitle: '<a href="https://www.sliit.lk/about/campuses-centers/kandy-uni/" target="_blank" rel="noopener noreferrer">SLIIT, Kandy</a>',
    description: 'Currently an undergraduate student continuing my studies in Artificial Intelligence at <a href="https://www.sliit.lk/about/campuses-centers/kandy-uni/" target="_blank" rel="noopener noreferrer">SLIIT Kandy uni</a>.',
  },
  {
    date: 'First Year',
    title: 'BSc (Hons) in Information Technology - AI Specialization',
    subtitle: '<a href="https://www.sliit.lk/" target="_blank" rel="noopener noreferrer">SLIIT, Malabe</a>',
    description: 'Completed the first year of my degree at <a href="https://www.sliit.lk/" target="_blank" rel="noopener noreferrer">SLIIT</a>, building a foundational understanding of AI and computer science.',
  },
  {
    date: 'Grade 6-13',
    title: 'GCE A/Levels - Physical Science Stream',
    subtitle: 'Mahinda Rajapaksha College, Homagama',
    description: 'Completed my secondary education, focusing on mathematics and physical sciences.',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'GitHub', url: 'https://github.com/kesaruhasun', icon: Github },
  { name: 'X (Twitter)', url: 'https://x.com/KesaruHasun', icon: Twitter },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/kesaruhasun/', icon: Linkedin },
  { name: 'Facebook', url: 'https://www.facebook.com/kesaruhasun', icon: Facebook },
  { name: 'Instagram', url: 'https://www.instagram.com/kesaruhasun/', icon: Instagram },
  { name: 'Dev.to', url: 'https://dev.to/kesaru_hasun', icon: Code },
];
