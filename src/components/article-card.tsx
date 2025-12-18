
import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { ArrowRight } from 'lucide-react';
import { Badge } from './ui/badge';

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  const placeholder = getPlaceholderImage(article.imagePlaceholderId);

  return (
    <Link href={`/chronicles/${article.slug}`} className="group block">
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 bg-card border border-border hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10">
        <CardHeader className="p-0">
          <div className="relative w-full overflow-hidden">
            <Image
              src={placeholder.imageUrl}
              alt={article.title}
              width={1200}
              height={675}
              className="object-contain w-full h-auto transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={placeholder.imageHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent transition-all duration-300 group-hover:scale-105 group-hover:opacity-0"></div>
          </div>
        </CardHeader>
        <CardContent className="flex-grow p-6 space-y-3">
          <CardTitle className="text-xl group-hover:text-primary transition-colors">{article.title}</CardTitle>
          <CardDescription>{article.excerpt}</CardDescription>
           <div className="flex flex-wrap gap-2 pt-2">
            {article.tags.slice(0,2).map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
        </div>
        </CardContent>
        <CardFooter className="p-6 pt-0">
          <div className="text-sm font-semibold text-primary flex items-center">
            Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
