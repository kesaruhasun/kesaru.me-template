import type { NavLink, Project, Article, SkillCategory, TimelineItem, SocialLink } from '@/types';
import { Github, Twitter, Linkedin } from 'lucide-react';

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'nexus' },
  { href: '/ventures', label: 'ventures' },
  { href: '/chronicles', label: 'chronicles' },
  { href: '/about', label: 'about' },
  { href: '/beacon', label: 'contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Project Nebula: A Data Visualization Tool',
    description: 'A decentralized cloud storage solution using IPFS and blockchain technology to ensure data privacy and sovereignty.',
    technologies: ['React', 'D3.js', 'Next.js', 'Firebase'],
    link: '#',
    imagePlaceholderId: 'project-1',
  },
  {
    id: 'proj-2',
    title: 'Code-Synth: AI-Powered Code Generator',
    description: 'An AI-powered platform for predictive analytics in the financial markets, leveraging deep learning models.',
    technologies: ['Python', 'GPT-3', 'React', 'Node.js'],
    link: '#',
    imagePlaceholderId: 'project-2',
  },
  {
    id: 'proj-3',
    title: 'Cyberspace Sentinel',
    description: 'A real-time threat intelligence dashboard for cybersecurity professionals, providing actionable insights and visualizations.',
    technologies: ['Vue.js', 'D3.js', 'Go', 'Elasticsearch'],
    link: '#',
    imagePlaceholderId: 'project-3',
  },
  {
    id: 'proj-4',
    title: 'Helios VR',
    description: 'An immersive virtual reality experience for architectural visualization, allowing clients to walk through designs before construction.',
    technologies: ['Unity', 'C#', 'Oculus SDK', 'Blender'],
    link: '#',
    imagePlaceholderId: 'project-4',
  },
];

export const ARTICLES: Article[] = [
  {
    slug: 'demystifying-quantum-entanglement',
    title: 'Demystifying Quantum Entanglement',
    excerpt: 'Exploring the shift from centralized platforms to a more open, user-controlled internet.',
    date: '2024-10-26',
    category: 'Technology',
    tags: ['Web3', 'Blockchain', 'Decentralization'],
    imagePlaceholderId: 'article-1',
    content: `
## The Dawn of a New Internet Era

For decades, the internet has been dominated by a handful of tech giants. This centralization, while convenient, has raised concerns about data privacy, censorship, and innovation. The decentralized web, or Web3, promises a paradigm shift.

### Core Principles of Web3

*   **Decentralization:** Power and control are distributed among users, not concentrated in a single entity.
*   **Trustlessness:** Interactions are facilitated by smart contracts and cryptographic proofs, reducing the need for intermediaries.
*   **Permissionlessness:** Anyone can participate, build, and innovate without seeking approval from a central authority.

This article delves into the core technologies powering this movement, from blockchain and smart contracts to decentralized storage and identity solutions.
    `,
  },
  {
    slug: 'the-future-of-decentralized-ai',
    title: 'The Future of Decentralized AI',
    excerpt: 'A deep dive into techniques for building blazing-fast React applications.',
    date: '2024-09-15',
    category: 'Development',
    tags: ['React', 'Performance', 'JavaScript'],
    imagePlaceholderId: 'article-2',
    content: `
## Why Performance Matters

In today's fast-paced digital world, user experience is paramount. A slow-loading or sluggish application can lead to high bounce rates and frustrated users. For React developers, understanding how to optimize performance is a critical skill.

### Key Optimization Strategies

1.  **Memoization:** Using \`React.memo\`, \`useMemo\`, and \`useCallback\` to prevent unnecessary re-renders.
2.  **Code Splitting:** Leveraging dynamic \`import()\` and React.lazy to load components only when they are needed.
3.  **Virtualization:** Efficiently rendering large lists and tabular data using libraries like React Window.

We'll explore each of these techniques with practical code examples and performance benchmarks.
    `,
  },
  {
    slug: 'building-a-neural-network-from-scratch',
    title: 'Building a Neural Network from Scratch',
    excerpt: 'Principles and best practices for designing robust, scalable, and developer-friendly APIs.',
    date: '2024-08-01',
    category: 'Architecture',
    tags: ['API', 'REST', 'GraphQL', 'System Design'],
    imagePlaceholderId: 'article-3',
    content: `
## The Backbone of Modern Applications

APIs are the connective tissue of the digital world, enabling applications to communicate and share data. A well-designed API can accelerate development and foster a vibrant ecosystem. A poorly designed one can become a bottleneck and a source of frustration.

### REST vs. GraphQL: A Comparison

*   **REST (Representational State Transfer):** A mature, resource-oriented architectural style that has been the standard for years. It's built on standard HTTP methods and is widely understood.
*   **GraphQL:** A query language for APIs that allows clients to request exactly the data they need, and nothing more. This can lead to more efficient data fetching and improved performance.

This post will guide you through the principles of good API design, helping you choose the right approach for your next project.
    `,
  },
  {
    slug: 'ethical-ai-navigating-the-new-frontier',
    title: 'Ethical AI: Navigating the New Frontier',
    excerpt: 'As artificial intelligence becomes more powerful, the ethical implications demand our attention.',
    date: '2023-07-20',
    category: 'AI',
    tags: ['AI', 'Ethics', 'Technology', 'Society'],
    imagePlaceholderId: 'article-4',
    content: `
## With Great Power Comes Great Responsibility

Artificial intelligence is no longer science fiction; it's a part of our daily lives. From recommendation algorithms to autonomous vehicles, AI is transforming industries and society. However, this rapid advancement brings with it a host of ethical challenges.

### Key Ethical Considerations in AI

*   **Bias:** AI models trained on biased data can perpetuate and even amplify existing societal inequalities.
*   **Transparency:** The "black box" nature of some complex models makes it difficult to understand their decision-making processes.
*   **Accountability:** When an AI system makes a mistake, who is responsible?

We must proactively address these issues to ensure that AI is developed and deployed in a way that benefits all of humanity.
    `,
  },
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['JavaScript', 'TypeScript', 'Python', 'Solidity', 'Go', 'HTML/CSS'],
  },
  {
    title: 'Frameworks & Libraries',
    skills: ['React', 'Next.js', 'Node.js', 'Vue.js', 'Express', 'TensorFlow', 'ethers.js'],
  },
  {
    title: 'Databases & Storage',
    skills: ['PostgreSQL', 'MongoDB', 'Firebase', 'Elasticsearch', 'IPFS'],
  },
  {
    title: 'Platforms & Tools',
    skills: ['Docker', 'Kubernetes', 'Google Cloud', 'Vercel', 'Git', 'Figma'],
  },
];

export const EXPERIENCE: TimelineItem[] = [
  {
    date: '2020 - Present',
    title: 'Lead Architect',
    subtitle: 'Innovate Corp.',
    description: 'Led the design and development of scalable, high-performance web applications. Architected microservices-based systems on GCP and Kubernetes. Mentored a team of 10+ engineers.',
  },
  {
    date: '2018 - 2020',
    title: 'Senior Software Engineer',
    subtitle: 'Tech Solutions Inc.',
    description: 'Developed full-stack features for a flagship SaaS product using React and Node.js. Improved application performance by 30% through targeted optimizations.',
  },
  {
    date: '2016 - 2018',
    title: 'Software Engineer',
    subtitle: 'Digital Creations',
    description: 'Built and maintained client websites and e-commerce platforms. Gained expertise in frontend development and user experience design.',
  },
];

export const EDUCATION: TimelineItem[] = [
  {
    date: '2012 - 2016',
    title: 'B.S. in Computer Science',
    subtitle: 'University of Technology',
    description: 'Graduated with honors. Focused on artificial intelligence and distributed systems. President of the University Coding Club.',
  },
];

export const SOCIAL_LINKS: SocialLink[] = [
    { name: 'GitHub', url: '#', icon: Github },
    { name: 'Twitter', url: '#', icon: Twitter },
    { name: 'LinkedIn', url: '#', icon: Linkedin },
];
