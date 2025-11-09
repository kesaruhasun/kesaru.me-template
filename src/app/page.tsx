'use client';

import Link from 'next/link';
import { PROJECTS, SOCIAL_LINKS } from '@/lib/data';
import { ProjectCard } from '@/components/project-card';
import { ArticleCard } from '@/components/article-card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Mail } from 'lucide-react';
import { TypingAnimation } from '@/components/typing-animation';
import { getAllArticlesSorted } from '@/lib/articles';
import type { Article } from '@/types';

export default function Home() {
    const latestVentures = PROJECTS.slice(0, 3);
    const recentChronicles = getAllArticlesSorted().slice(0, 2) as Article[];

    return (
        <div className="space-y-16">
            <section className="text-center py-20">
                <div>
                    <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tight text-white">Kesaru</h1>
                    <p className="mt-4 text-lg md:text-xl text-primary/90">
                        <TypingAnimation text="Code, Create, Innovate" />
                    </p>
                    <div className="mt-8 flex justify-center gap-4">
                        {SOCIAL_LINKS.map((social) => (
                            <Button key={social.name} variant="outline" size="icon" asChild className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                                <a href={social.url} target="_blank" rel="noopener noreferrer">
                                    <social.icon className="h-5 w-5" />
                                </a>
                            </Button>
                        ))}
                         <Button variant="outline" size="icon" asChild className="bg-white/10 border-white/20 text-white hover:bg-white/20">
                            <a href="mailto:contact@kesaru.dev">
                               <Mail className="h-5 w-5" />
                            </a>
                        </Button>
                    </div>
                     <div className="mt-8 text-center">
                        <Button asChild>
                            <Link href="/about">
                                More About Me <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>

            <section>
                <h2 className="text-3xl font-bold font-headline mb-8">Recent Chronicles</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {recentChronicles.map((article) => (
                        <ArticleCard key={article.slug} article={article} />
                    ))}
                </div>
                <div className="mt-8 text-center">
                    <Button asChild variant="ghost">
                        <Link href="/chronicles">
                            Read All Blog <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </section>

            <section>
                <h2 className="text-3xl font-bold font-headline mb-8">Latest Ventures</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {latestVentures.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
                 <div className="mt-8 text-center">
                    <Button asChild variant="ghost">
                        <Link href="/ventures">
                            View All Projects <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </section>
        </div>
    );
}
