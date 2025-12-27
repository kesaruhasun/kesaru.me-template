import { ProjectCard } from '@/components/project-card';
import { PROJECTS } from '@/lib/data';
import { MotionSection } from "@/components/ui/motion-section";

export default function VenturesPage() {
  return (
    <div className="space-y-12">
      <MotionSection className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-headline">
          Ventures
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
          A collection of personal and professional projects. Each one is a story of a challenge, a learning experience, and a solution.
        </p>
      </MotionSection>

      <MotionSection>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </MotionSection>
    </div>
  );
}
