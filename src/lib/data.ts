import type { NavLink, Project, Article, SkillCategory, TimelineItem, SocialLink } from '@/types';
import { Github, Twitter, Linkedin, Instagram, Facebook, Code } from 'lucide-react';

export const NAV_LINKS: NavLink[] = [
  { href: '/', label: 'Home' },
  { href: '/ventures', label: 'Projects' },
  { href: '/chronicles', label: 'Blog' },
  { href: '/about', label: 'About' },
  { href: '/beacon', label: 'Contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 'tekkeys-v1',
    title: 'Tekkeys: Building the Future, Guiding the Present',
    description: 'A dual-mission company focused on building specialized AI Agentic Systems and operating as an AI Automation Agency to help businesses integrate advanced solutions.',
    technologies: ['AI', 'Automation', 'Consulting'],
    link: '/chronicles/the-tekkeys-story',
    imagePlaceholderId: 'tekkeys-cover',
  },
];

export const ARTICLES: Article[] = [
  {
    slug: 'the-tekkeys-story',
    title: 'The Tekkeys Story: The Gods Creating the Gods',
    excerpt: 'The origin story of Tekkeys, our dual mission, and our flagship AI Agentic System, AutoPost. Discover how we are building the pantheon of automation.',
    date: '2024-11-01',
    category: 'Ventures',
    tags: ['Tekkeys', 'AI', 'Automation', 'Startups', 'AutoPost'],
    imagePlaceholderId: 'tekkeys-cover',
    content: `
## The Origin and Core Mission

**Tekkeys** is the company Inusha and I founded because we saw a massive problem that needed solving—not just with a single app, but with a whole new approach to automation. Initially, we're based right here in **Sri Lanka**, but the problems we solve are global.

Our mission is now defined: **Tekkeys is the Pantheon of Automation.** We are the architects. We build the infrastructure, and we create **AI Agentic Systems** that act as intelligent partners to eliminate every repetitive task possible. When we talk about our agents, we mean it: **we are the Gods creating the Gods.**

But here’s the smart bit: As we build these complex systems, we've developed crucial, real-world expertise in advanced AI orchestration and reliable deployment. So, Tekkeys also operates as an **AI Automation Agency**. We leverage that deep, specialized knowledge to **provide expert support and guidance**—think of us as consultants who are actually _in the trenches_ building complex AI solutions

We help others understand how to properly automate their toughest challenges. It's a dual mission: we build the future of AI automation, and we help local businesses integrate those solutions today.

---

### Our Flagship Product: AutoPost

Our first massive venture is **AutoPost**. This is our initial testament to our philosophy.

AutoPost is an **end-to-end AI Agentic System** that proves our core belief. It takes the entire manual, chaotic content workflow off your desk:

- **The Agentic Difference:** Our system automates the decision-making. It takes raw inputs, conducts a **contextual conversation** to refine the message, and performs autonomous quality control (like optimizing low-quality images).
    
- **The LRL Moat:** We ensured our system's divine power had local roots. We cracked the code on **Low-Resource Languages (LRLs)**, guaranteeing crucial **cultural accuracy and linguistic fidelity** in **Sinhala and Tamil** content—a level of nuance that no generic global platform can touch.
    
- **The Execution:** Our agents instantly deploy tailor-made campaigns across **20+ social media platforms** from one click, proving the power of autonomous scaling.
    

---

### Team, Credibility, and Technical Foundation

Our credibility rests on the technical foundation and strategic backing we've secured:

- **The Architects (The Gods):** We are **Kesaru Hasun** (SLIIT) and **Inusha Thathsara** (University of Moratuwa). Our expertise covers system architecture and advanced ML/Agent development.
    
- **Strategic Backing:** We are backed by the **Google for Startups Cloud Program**, the local **NEO VENTURES Incubator**, and the **Founder Institute (FI.CO)**. This confirms our model is viable and our architecture is scalable.
    
- **Financial Strategy:** Our model has successfully pivoted to **sustainable, consumption-based pricing** (starting at **$19/month**) to guarantee a minimum **60% gross margin**, proving that our high-value Agentic Systems are financially viable.
    `,
  },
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
    date: 'May 2024 - Present',
    title: 'Freelance Software Developer',
    subtitle: 'Remote',
    description: 'Focusing on UI modifications and building applications like barcode readers. I also work on personal projects, such as a fully automated system for social media content creation and posting, where AI handles everything from research to posting with my final consent.',
  },
   {
    date: 'Apr 2024 - May 2024',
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
    { name: 'Facebook', url: 'https://www.facebook.com/kesaruhasun', icon: Facebook },
    { name: 'Instagram', url: 'https://www.instagram.com/kesaruhasun/', icon: Instagram },
    { name: 'Dev.to', url: 'https://dev.to/kesaru_hasun', icon: Code },
];
