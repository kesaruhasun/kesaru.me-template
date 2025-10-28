import Link from 'next/link';
import { ARTICLES, PROJECTS } from '@/lib/data';
import { TypingAnimation } from '@/components/typing-animation';

const TerminalCommand = ({ command }: { command: string }) => (
  <div className="flex items-center gap-2">
    <span className="text-accent font-headline">$</span>
    <span className="text-accent font-headline">{command}</span>
  </div>
);

const TerminalOutputItem = ({ left, right }: { left: React.ReactNode; right: React.ReactNode }) => (
    <div className="flex justify-between items-start">
        <div className="text-muted-foreground">{left}</div>
        <div className="text-sm text-muted-foreground font-code">{right}</div>
    </div>
);

export default function Home() {
  const latestArticles = ARTICLES.slice(0, 3);
  const featuredProjects = PROJECTS.slice(0, 2);

  return (
    <div className="space-y-12 font-code">
      <section id="hero" className="space-y-4">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-foreground font-headline">
          Kesaru
        </h1>
        <div className="text-lg sm:text-xl md:text-2xl text-primary min-h-[3rem] sm:min-h-[2.75rem] flex items-center gap-2">
            <span className="text-primary font-bold">&gt;</span>
            <TypingAnimation />
        </div>
      </section>

      <section id="latest-articles" className="space-y-4">
        <TerminalCommand command="./get-latest-articles" />
        <div className="space-y-2 pl-4">
          {latestArticles.map((article) => (
            <TerminalOutputItem 
                key={article.slug}
                left={<Link href={`/chronicles/${article.slug}`} className="hover:text-primary transition-colors">{article.title}</Link>}
                right={`[${article.date}]`}
            />
          ))}
        </div>
      </section>

      <section id="featured-ventures" className="space-y-4">
        <TerminalCommand command="./show-recent-ventures" />
        <div className="space-y-2 pl-4">
            {featuredProjects.map((project) => (
                 <TerminalOutputItem 
                    key={project.id}
                    left={<Link href="/ventures" className="hover:text-primary transition-colors">{project.title}</Link>}
                    right={`[${project.technologies.slice(0, 2).join(', ')}]`}
                />
            ))}
        </div>
      </section>

    </div>
  );
}
