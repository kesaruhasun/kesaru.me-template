import type { TimelineItem as TimelineItemType } from '@/types';

type TimelineProps = {
  items: TimelineItemType[];
};

export function Timeline({ items }: TimelineProps) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 h-full w-0.5 bg-border" aria-hidden="true" />
      <div className="space-y-12">
        {items.map((item, index) => (
          <div key={index} className="relative flex items-start">
            <div className="flex-shrink-0 w-8 h-8 rounded-full bg-card border-2 border-primary flex items-center justify-center mr-4 z-10">
              <div className="w-3 h-3 rounded-full bg-primary" />
            </div>
            <div className="flex-grow pt-1">
              <p className="text-xs text-muted-foreground mb-1">{item.date}</p>
              <h3 className="text-lg font-semibold text-primary-foreground">{item.title}</h3>
              <div
                className="text-md font-medium text-foreground/90 mb-2 prose prose-invert prose-p:m-0 prose-a:text-accent prose-a:underline prose-a:underline-offset-2 prose-a:transition-colors hover:prose-a:text-accent/80"
                dangerouslySetInnerHTML={{ __html: item.subtitle }}
              />
              <div
                className="text-foreground/80 prose prose-invert prose-p:m-0 prose-a:text-accent prose-a:underline prose-a:underline-offset-2 prose-a:transition-colors hover:prose-a:text-accent/80"
                dangerouslySetInnerHTML={{ __html: item.description }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
