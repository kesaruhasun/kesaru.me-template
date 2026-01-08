
import type { NavLink, Project, SkillCategory, TimelineItem, SocialLink } from '@/types';
import { Github, Twitter, Linkedin, Instagram, Facebook, Code } from 'lucide-react';
import { siteConfig } from '@/config/site';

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
    id: 'project-1',
    title: 'Project Title 1',
    description: 'A brief description of your first project. Highlight the problem it solves and the impact it makes.',
    technologies: ['React', 'Next.js', 'Typescript'],
    link: 'https://github.com',
    articleLink: '/chronicles/hello-world',
    imagePlaceholderId: 'project-1',
  },
  {
    id: 'project-2',
    title: 'Project Title 2',
    description: 'A brief description of your second project. Describe the key features and technologies used.',
    technologies: ['AI', 'Python', 'FastAPI'],
    link: 'https://github.com',
    articleLink: '/chronicles/hello-world',
    imagePlaceholderId: 'project-2',
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL'],
  },
  {
    title: 'Frameworks & Tools',
    skills: ['React', 'Next.js', 'Node.js', 'Git', 'Docker'],
  },
  {
    title: 'Capabilities',
    skills: ['Frontend Development', 'Backend Development', 'API Design', 'System Architecture'],
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    date: '2024 - Present',
    title: 'Senior Developer',
    subtitle: '<a href="#" target="_blank" rel="noopener noreferrer">Tech Company</a>',
    description: 'Lead developer for core products, managing a team of 5 engineers and overseeing architectural decisions.',
  },
  {
    date: '2022 - 2024',
    title: 'Software Engineer',
    subtitle: 'Startup Inc',
    description: 'Built and maintained full-stack features for the main product. Improved system performance by 30%.',
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    date: '2018 - 2022',
    title: 'BSc in Computer Science',
    subtitle: 'University Name',
    description: 'Graduated with First Class Honours. Specialized in Artificial Intelligence and Software Engineering.',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
  { name: 'GitHub', url: siteConfig.links.github, icon: Github },
  { name: 'X (Twitter)', url: siteConfig.links.twitter, icon: Twitter },
  { name: 'LinkedIn', url: siteConfig.links.linkedin, icon: Linkedin },
  { name: 'Instagram', url: siteConfig.links.instagram, icon: Instagram },
];
