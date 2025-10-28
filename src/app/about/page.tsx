import { SKILLS, EXPERIENCE, EDUCATION } from '@/lib/data';
import { SkillBadge } from '@/components/skill-badge';
import { Timeline } from '@/components/timeline';
import { Briefcase, GraduationCap, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export default function AboutPage() {
  const heroImage = getPlaceholderImage('about-hero');
  return (
    <div className="space-y-16 sm:space-y-24">
      <section id="summary" className="grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary font-headline">
            About Kesaru
          </h1>
          <p className="text-lg text-muted-foreground">
            A software architect with a passion for building robust, scalable systems and elegant user experiences.
          </p>
          <p className="text-foreground/80">
            With over a decade of experience in the tech industry, I specialize in full-stack development, cloud infrastructure, and leading high-performing engineering teams. My approach is rooted in a deep understanding of computer science principles, combined with a pragmatic drive to deliver value and solve complex problems. I'm endlessly curious about the future of technology, particularly in the realms of artificial intelligence and decentralized systems.
          </p>
        </div>
        <div className="relative aspect-square rounded-lg overflow-hidden">
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
            />
        </div>
      </section>

      <section id="skills" className="space-y-8">
        <div className="flex items-center gap-4">
          <Sparkles className="h-8 w-8 text-primary" />
          <h2 className="text-3xl font-bold tracking-tight font-headline">Skills Toolkit</h2>
        </div>
        <div className="space-y-6">
          {SKILLS.map((category) => (
            <div key={category.title}>
              <h3 className="text-lg font-semibold text-muted-foreground mb-3">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <SkillBadge key={skill} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="experience" className="space-y-8">
        <div className="flex items-center gap-4">
          <Briefcase className="h-8 w-8 text-primary" />
          <h2 className="text-3xl font-bold tracking-tight font-headline">Professional Experience</h2>
        </div>
        <Timeline items={EXPERIENCE} />
      </section>

      <section id="education" className="space-y-8">
        <div className="flex items-center gap-4">
          <GraduationCap className="h-8 w-8 text-primary" />
          <h2 className="text-3xl font-bold tracking-tight font-headline">Education</h2>
        </div>
        <Timeline items={EDUCATION} />
      </section>
    </div>
  );
}
