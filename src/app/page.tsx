
import Link from 'next/link';
import { PROJECTS, SOCIAL_LINKS } from '@/lib/data';
import { ProjectCard } from '@/components/project-card';
import { ArticleCard } from '@/components/article-card';
import { JokeEntry } from "@/components/jokes/JokeEntry";
import { Button } from '@/components/ui/button';
import { ArrowRight, Mail } from 'lucide-react';
import { TypingAnimation } from '@/components/typing-animation';
import { getAllArticlesSorted } from '@/lib/articles';
import { getLatestJokes } from '@/lib/jokes';
import { MotionSection } from "@/components/ui/motion-section";
import type { Article } from '@/types';
import { siteConfig } from '@/config/site';

export default async function Home() {
    const latestVentures = PROJECTS.slice(0, 3);
    const recentChronicles = getAllArticlesSorted().slice(0, 2) as Article[];
    const recentJokes = await getLatestJokes(2);

    return (
        <div className="space-y-16">
            <MotionSection className="text-center py-20">
                <div>
                    <h1 className="text-5xl md:text-7xl font-bold font-headline tracking-tight text-white">{siteConfig.name}</h1>
                    <p className="mt-4 text-lg md:text-xl text-primary/90">
                        <TypingAnimation text={siteConfig.headline} />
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
                            <a href={`mailto:${siteConfig.email}`}>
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
            </MotionSection>

            <MotionSection>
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
            </MotionSection>

            {/* Latest Logs Section */}
            <MotionSection>
                <h2 className="text-3xl font-bold font-headline mb-8">Latest Logs</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
                    {recentJokes.map((joke, index) => (
                        <JokeEntry
                            key={joke.id}
                            index={index}
                            {...joke}
                        />
                    ))}
                </div>
                <div className="mt-8 text-center">
                    <Button asChild variant="ghost">
                        <Link href="/jokes">
                            View The Archive <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </MotionSection>

            <MotionSection>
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
            </MotionSection>
        </div>
    );
}
