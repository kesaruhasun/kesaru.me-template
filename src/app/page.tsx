import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Rss } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { PROJECTS, ARTICLES } from '@/lib/data';
import { ProjectCard } from '@/components/project-card';
import { ArticleCard } from '@/components/article-card';
import { NewsletterForm } from '@/components/newsletter-form';
import { TypingAnimation } from '@/components/typing-animation';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export default function Home() {
  const featuredProjects = PROJECTS.slice(0, 2);
  const latestArticles = ARTICLES.slice(0, 2);

  return (
    <div className="space-y-16 sm:space-y-24">
      <section id="hero" className="text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-primary font-headline">
          Kesaru
        </h1>
        <div className="mt-4 text-lg sm:text-xl md:text-2xl text-muted-foreground min-h-[3rem] sm:min-h-[2.75rem]">
          <TypingAnimation />
        </div>
        <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-foreground/80">
          A creative technologist and software architect crafting futuristic digital experiences. Exploring the confluence of code, design, and strategy.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <Button asChild size="lg">
            <Link href="/ventures">Explore Ventures</Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/beacon">Get In Touch</Link>
          </Button>
        </div>
      </section>

      <section id="featured-ventures" className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight font-headline">Featured Ventures</h2>
          <Button asChild variant="link" className="text-primary">
            <Link href="/ventures">View All <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      <section id="latest-chronicles" className="space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight font-headline">Latest Chronicles</h2>
          <Button asChild variant="link" className="text-primary">
            <Link href="/chronicles">Read More <ArrowRight className="ml-2 h-4 w-4" /></Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {latestArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      <section id="newsletter" className="py-12 bg-card rounded-lg px-6">
        <div className="max-w-2xl mx-auto text-center">
          <Rss className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-4 text-2xl sm:text-3xl font-bold tracking-tight font-headline">Subscribe to the Feed</h2>
          <p className="mt-2 text-lg text-muted-foreground">
            Get the latest chronicles, venture updates, and insights delivered straight to your inbox.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
