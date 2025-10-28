'use client';

import Link from 'next/link';
import { ARTICLES, PROJECTS } from '@/lib/data';
import { TypingAnimation } from '@/components/typing-animation';
import { useViewMode } from '@/context/ViewModeContext';
import { ProjectCard } from '@/components/project-card';
import { ArticleCard } from '@/components/article-card';
import { Button } from '@/components/ui/button';

const TerminalCommand = ({ command, showOutput = true }: { command: string, showOutput?: boolean }) => (
  <div className="flex items-center gap-2 font-code text-base">
    <span className="text-primary">kesaru@portfolio</span>
    <span className="text-foreground">:</span>
    <span className="text-accent">~</span>
    <span className="text-foreground">$</span>
    {showOutput ? (
       <p className="text-foreground flex-1">{command}</p>
    ) : (
      <TypingAnimation text={command} className="text-foreground" />
    )}
  </div>
);


const TerminalOutputItem = ({ left, right }: { left: React.ReactNode; right: React.ReactNode }) => (
    <div className="flex justify-between items-start">
        <div className="text-muted-foreground">{left}</div>
        <div className="text-sm text-muted-foreground font-code">{right}</div>
    </div>
);

function CliView() {
    const latestArticles = ARTICLES.slice(0, 3);
    const featuredProjects = PROJECTS.slice(0, 2);

    return (
        <div className="space-y-6 font-code p-4 bg-background/50 rounded-lg border border-border/20">
             <div className="space-y-2">
                <TerminalCommand command="cat ./welcome.txt" />
                <div className="pl-4 space-y-2 text-foreground">
                    <p>Welcome to my interactive terminal.</p>
                    <p>Type <span className="text-accent">'help'</span> to see a list of available commands.</p>
                </div>
            </div>

            <div className="space-y-2">
                <TerminalCommand command="ls -l ./ventures" />
                 <div className="pl-4 mt-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1">
                    {featuredProjects.map((project) => (
                        <TerminalOutputItem
                            key={project.id}
                            left={<Link href="/ventures" className="text-primary hover:underline">{project.title.toLowerCase().replace(/ /g, '_')}.sh</Link>}
                            right={`[${project.technologies.slice(0, 2).join(', ')}]`}
                        />
                    ))}
                </div>
            </div>

            <div className="space-y-2">
                <TerminalCommand command="ls -l ./chronicles" />
                <div className="pl-4 mt-2 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-1">
                    {latestArticles.map((article) => (
                        <TerminalOutputItem 
                            key={article.slug}
                            left={<Link href={`/chronicles/${article.slug}`} className="text-primary hover:underline">{article.slug}.md</Link>}
                            right={`[${article.date}]`}
                        />
                    ))}
                </div>
            </div>

             <div className="space-y-2">
                <TerminalCommand command="" showOutput={false} />
            </div>
        </div>
    );
}


function GuiView() {
  const latestArticles = ARTICLES.slice(0, 3);
  const featuredProjects = PROJECTS.slice(0, 3);

  return (
    <div className="space-y-16 sm:space-y-24">
      <section id="hero" className="text-center space-y-6">
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-primary font-headline">
          Kesaru
        </h1>
        <div className="text-xl sm:text-2xl md:text-3xl text-foreground/80 max-w-3xl mx-auto flex items-center justify-center gap-2 min-h-9">
            <TypingAnimation />
        </div>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          A software architect and creative technologist building the next generation of web experiences.
        </p>
        <div className="flex gap-4 justify-center">
            <Button asChild size="lg">
                <Link href="/ventures">View My Work</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
                <Link href="/beacon">Get In Touch</Link>
            </Button>
        </div>
      </section>

      <section id="featured-ventures" className="space-y-8">
        <h2 className="text-3xl font-bold text-center tracking-tight font-headline">Featured Ventures</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section id="latest-articles" className="space-y-8">
        <h2 className="text-3xl font-bold text-center tracking-tight font-headline">Latest Chronicles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {latestArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

    </div>
  );
}


export default function Home() {
  const { viewMode } = useViewMode();

  if (viewMode === 'cli') {
    return <CliView />;
  }

  return <GuiView />;
}
