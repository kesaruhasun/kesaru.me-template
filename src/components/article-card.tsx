import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import { Calendar, Folder, ArrowRight } from 'lucide-react';

type ArticleCardProps = {
  article: Article;
};

export function ArticleCard({ article }: ArticleCardProps) {
  const placeholder = getPlaceholderImage(article.imagePlaceholderId);

  return (
    <Link href={`/chronicles/${article.slug}`} className="group block">
      <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 group-hover:border-primary/60 group-hover:shadow-lg group-hover:shadow-primary/10">
        <CardHeader>
          <div className="aspect-[3/2] relative overflow-hidden rounded-md mb-4">
            <Image
              src={placeholder.imageUrl}
              alt={article.title}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              data-ai-hint={placeholder.imageHint}
            />
          </div>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" />
              <span>{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Folder className="h-3.5 w-3.5" />
              <span>{article.category}</span>
            </div>
          </div>
          <CardTitle className="mt-2 text-xl group-hover:text-primary transition-colors">{article.title}</CardTitle>
        </CardHeader>
        <CardContent className="flex-grow">
          <CardDescription>{article.excerpt}</CardDescription>
        </CardContent>
        <CardFooter>
          <div className="text-sm font-semibold text-primary flex items-center">
            Read More <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
