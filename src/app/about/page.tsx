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
            About Me
          </h1>
          <p className="text-lg text-muted-foreground">
            I'm Kesaru Hasun Dhanasinghe, an undergraduate AI student with a deep passion for automation.
          </p>
          <div className="text-foreground/80 space-y-4">
            <p>
              I believe there is nothing in this world that cannot be automated. My supreme goal is to create fully automated companies, enabling "SOLO-preneurs" supported by AI agents that handle every task and sub-task.
            </p>
            <p>
              I'm a "really good problem solver" at heart—the core of being an engineer. My skills are a reflection of my philosophy: I learn what's necessary to get the job done. This has led me through Python, Generative AI, web technologies, and the depths of the Linux terminal.
            </p>
             <p>
              Inspired by thinkers like Elon Musk and characters like Sherlock Holmes' Mycroft, I'm driven to solve larger problems and build systems that are efficient, autonomous, and intelligent.
            </p>
          </div>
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
