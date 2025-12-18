import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { getPlaceholderImage } from '@/lib/placeholder-images';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const placeholder = getPlaceholderImage(project.imagePlaceholderId);

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 bg-card border border-border hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10 group">
      <CardHeader className="p-0">
        <div className="aspect-[4/3] relative overflow-hidden">
          <Image
            src={placeholder.imageUrl}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint={placeholder.imageHint}
          />
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent transition-transform duration-300 group-hover:scale-105"></div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow p-6 space-y-3">
        <CardTitle className="text-xl">{project.title}</CardTitle>
        <CardDescription>{project.description}</CardDescription>
        <div className="flex flex-wrap gap-2 pt-2">
          {project.technologies.slice(0,3).map((tech) => (
            <Badge key={tech} variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">
              {tech}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex items-center gap-4">
        <Button asChild>
            <Link href={project.link} target="_blank" rel="noopener noreferrer">
                View Project
            </Link>
        </Button>
        {project.articleLink && (
            <Button asChild variant="secondary">
                <Link href={project.articleLink}>
                    More Info
                </Link>
            </Button>
        )}
      </CardFooter>
    </Card>
  );
}
