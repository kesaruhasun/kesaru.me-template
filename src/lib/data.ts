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
<h2>The Origin and Core Mission</h2>
<p><strong><a href="https://tekkeys.com" target="_blank" rel="noopener noreferrer">Tekkeys</a></strong> is the company Inusha and I founded because we saw a massive problem that needed solving—not just with a single app, but with a whole new approach to automation. Initially, we're based right here in <strong>Sri Lanka</strong>, but the problems we solve are global.</p>
<p>Our mission is now defined: <strong>Tekkeys is the Pantheon of Automation.</strong> We are the architects. We build the infrastructure, and we create <strong>AI Agentic Systems</strong> that act as intelligent partners to eliminate every repetitive task possible. When we talk about our agents, we mean it: <strong>we are the Gods creating the Gods.</strong></p>
<p>But here’s the smart bit: As we build these complex systems, we've developed crucial, real-world expertise in advanced AI orchestration and reliable deployment. So, Tekkeys also operates as an <strong>AI Automation Agency</strong>. We leverage that deep, specialized knowledge to <strong>provide expert support and guidance</strong>—think of us as consultants who are actually <em>in the trenches</em> building complex AI solutions</p>
<p>We help others understand how to properly automate their toughest challenges. It's a dual mission: we build the future of AI automation, and we help local businesses integrate those solutions today.</p>

<hr class="my-6 border-border" />

<h3>Our Flagship Product: AutoPost</h3>
<p>Our first massive venture is <strong><a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a></strong>. This is our initial testament to our philosophy.</p>
<p>AutoPost is an <strong>end-to-end AI Agentic System</strong> that proves our core belief. It takes the entire manual, chaotic content workflow off your desk:</p>
<ul>
    <li class="mb-2"><strong>The Agentic Difference:</strong> Our system automates the decision-making. It takes raw inputs, conducts a <strong>contextual conversation</strong> to refine the message, and performs autonomous quality control (like optimizing low-quality images).</li>
    <li class="mb-2"><strong>The LRL Moat:</strong> We ensured our system's divine power had local roots. We cracked the code on <strong>Low-Resource Languages (LRLs)</strong>, guaranteeing crucial <strong>cultural accuracy and linguistic fidelity</strong> in <strong>Sinhala and Tamil</strong> content—a level of nuance that no generic global platform can touch.</li>
    <li><strong>The Execution:</strong> Our agents instantly deploy tailor-made campaigns across <strong>20+ social media platforms</strong> from one click, proving the power of autonomous scaling.</li>
</ul>

<hr class="my-6 border-border" />

<h3>Team, Credibility, and Technical Foundation</h3>
<p>Our credibility rests on the technical foundation and strategic backing we've secured:</p>
<ul>
    <li class="mb-2"><strong>The Architects (The Gods):</strong> We are <strong><a href="https://www.linkedin.com/in/kesaruhasun/" target="_blank" rel="noopener noreferrer">Kesaru Hasun</a></strong> (SLIIT) and <strong><a href="https://www.linkedin.com/in/inusha-gunasekara-9996632a5/" target="_blank" rel="noopener noreferrer">Inusha Thathsara</a></strong> (University of Moratuwa). Our expertise covers system architecture and advanced ML/Agent development.</li>
    <li class="mb-2"><strong>Strategic Backing:</strong> We are backed by the <strong><a href="https://startup.google.com/" target="_blank" rel="noopener noreferrer">Google for Startups Cloud Program</a></strong>, the local <strong><a href="https://neoventures.lk" target="_blank" rel="noopener noreferrer">NEO VENTURES Incubator</a></strong>, and the <strong><a href="https://fi.co" target="_blank" rel="noopener noreferrer">Founder Institute (FI.CO)</a></strong>. This confirms our model is viable and our architecture is scalable.</li>
    <li><strong>Financial Strategy:</strong> Our model has successfully pivoted to <strong>sustainable, consumption-based pricing</strong> (starting at <strong>$19/month</strong>) to guarantee a minimum <strong>60% gross margin</strong>, proving that our high-value Agentic Systems are financially viable.</li>
</ul>
    `,
  },
  {
    slug: 'autopost-the-first-god',
    title: 'AutoPost: The First God in the Pantheon',
    excerpt: 'A look at AutoPost, the AI Agentic System built to solve the content crisis by automating the entire workflow from idea to deployment.',
    date: '2024-10-28',
    category: 'Ventures',
    tags: ['AutoPost', 'AI Agent', 'Automation', 'Content Creation'],
    imagePlaceholderId: 'autopost-cover',
    content: `
<h2>The Necessity of Creation</h2>
<p>You know the moment, don't you? That sheer, draining frustration of the Content Crisis. The realization that entrepreneurs are losing hours every day to the same tedious, fragmented ritual: jumping between design, writing, editing, and scheduling apps just to publish a single post. This chaos was an affront to the efficiency <a href="https://www.linkedin.com/in/inusha-gunasekara-9996632a5/" target="_blank" rel="noopener noreferrer">Inusha</a> and I valued. We saw the systemic failure, and we knew the solution couldn't be just another app; it had to be the first Agentic God—a system capable of autonomy.</p>
<p><a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a> is the direct result of that necessary creation. It is the first powerful demonstration of our core philosophy: eliminating the human cost of repetitive tasks completely.</p>
    
<hr class="my-6 border-border" />
    
<h2>The Agentic Spark: Replacing the Workflow</h2>
<p><a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a> is far more than a tool; it is an end-to-end AI Agentic System designed to remove the entire, painful content workflow from your life. We built it to embody true digital intelligence:</p>
<ul class="space-y-3">
<li><strong>Autonomous Intelligence:</strong> The agent is given a raw, messy input—a simple idea or a low-quality photo—the kind of input that would make any human assistant groan. The Agent takes control, using sophisticated multimodal AI to instantly understand the user's intent.</li>
<li><strong>The Contextual Conversation:</strong> This is where the magic of the Agent shines. If the input is unclear, it initiates a brief, critical contextual conversation with the user to clarify the message, tone, and goals. It eliminates the back-and-forth and prevents errors before they happen.</li>
<li><strong>Built-in Quality Control:</strong> The agent applies its own professional judgment, autonomously optimizing and tailoring low-quality images and messy text. It ensures the final output is polished and adheres perfectly to the professional standards required across all platforms.</li>
</ul>

<hr class="my-6 border-border" />

<h2>The Divine Moat: Mastering Low-Resource Languages</h2>
<p>Our greatest challenge, and our greatest power, lies in language. We poured our expertise into mastering Low-Resource Languages (LRLs). We didn't settle for generic machine translation. Instead, <a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a> guarantees cultural accuracy and linguistic fidelity in Sinhala and Tamil content. This commitment to nuance and local excellence is a defensible strategic moat that generic global AI platforms cannot reliably match.</p>
<p>By automating the decision-making, the optimization, and the deployment across 20+ channels with a single click, <a href="https://autopost.tekkeys.com" target="_blank" rel="noopener noreferrer">AutoPost</a> serves as the perfect first God in our Pantheon—proving that we, the architects, can deliver powerful, intelligent, and scalable automation solutions to the world.</p>
    `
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
<h2>The Dawn of a New Internet Era</h2>

<p>For decades, the internet has been dominated by a handful of tech giants. This centralization, while convenient, has raised concerns about data privacy, censorship, and innovation. The decentralized web, or Web3, promises a paradigm shift.</p>

<h3>Core Principles of Web3</h3>

<ul class="list-disc list-inside space-y-2">
  <li><strong>Decentralization:</strong> Power and control are distributed among users, not concentrated in a single entity.</li>
  <li><strong>Trustlessness:</strong> Interactions are facilitated by smart contracts and cryptographic proofs, reducing the need for intermediaries.</li>
  <li><strong>Permissionlessness:</strong> Anyone can participate, build, and innovate without seeking approval from a central authority.</li>
</ul>

<p>This article delves into the core technologies powering this movement, from blockchain and smart contracts to decentralized storage and identity solutions.</p>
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
<h2>Why Performance Matters</h2>
<p>In today's fast-paced digital world, user experience is paramount. A slow-loading or sluggish application can lead to high bounce rates and frustrated users. For React developers, understanding how to optimize performance is a critical skill.</p>

<h3>Key Optimization Strategies</h3>
<ol class="list-decimal list-inside space-y-2">
  <li><strong>Memoization:</strong> Using \`React.memo\`, \`useMemo\`, and \`useCallback\` to prevent unnecessary re-renders.</li>
  <li><strong>Code Splitting:</strong> Leveraging dynamic \`import()\` and React.lazy to load components only when they are needed.</li>
  <li><strong>Virtualization:</strong> Efficiently rendering large lists and tabular data using libraries like React Window.</li>
</ol>

<p>We'll explore each of these techniques with practical code examples and performance benchmarks.</p>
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
