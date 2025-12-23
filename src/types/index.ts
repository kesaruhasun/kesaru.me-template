export type NavLink = {
  href: string;
  label: string;
};

export type Project = {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  link: string;
  articleLink?: string;
  imagePlaceholderId: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  tags: string[];
  imagePlaceholderId: string;
  status?: string;
  content: string; // Markdown content
};

export type SkillCategory = {
  title: string;
  skills: string[];
};

export type TimelineItem = {
  date: string;
  title: string;
  subtitle: string;
  description: string;
};

export type SocialLink = {
  name: string;
  url: string;
  icon: React.ComponentType<{ className?: string }>;
};
