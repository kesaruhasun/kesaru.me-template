import { ProjectCard } from '@/components/project-card';
import { PROJECTS } from '@/lib/data';

export default function VenturesPage() {
  return (
    <div className="space-y-12">
      <header className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary font-headline">
          Ventures
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
          A collection of personal and professional projects. Each one is a story of a challenge, a learning experience, and a solution.
        </p>
      </header>

      <section>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
