import { ArticleCard } from '@/components/article-card';
import { getAllArticlesSorted } from '@/lib/articles';
import { MotionSection } from "@/components/ui/motion-section";
import type { Article } from '@/types';

export default function ChroniclesPage() {
  const articles = getAllArticlesSorted() as Article[];
  return (
    <div className="space-y-12">
      <MotionSection className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-foreground font-headline">
          Chronicles
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
          Thoughts on technology, design, and the future. A log of ideas, experiments, and reflections.
        </p>
      </MotionSection>

      <MotionSection>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </MotionSection>
    </div>
  );
}
