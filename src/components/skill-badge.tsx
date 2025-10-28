import { Badge } from './ui/badge';

type SkillBadgeProps = {
  skill: string;
};

export function SkillBadge({ skill }: SkillBadgeProps) {
  return (
    <Badge
      variant="outline"
      className="text-sm py-1.5 px-3 border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-default"
    >
      {skill}
    </Badge>
  );
}
