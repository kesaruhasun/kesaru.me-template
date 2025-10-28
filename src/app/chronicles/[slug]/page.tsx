import { ARTICLES } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Calendar, Folder, Tag } from 'lucide-react';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';

type ArticlePageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return ARTICLES.map((article) => ({
    slug: article.slug,
  }));
}

export default function ArticlePage({ params }: ArticlePageProps) {
  const article = ARTICLES.find((a) => a.slug === params.slug);

  if (!article) {
    notFound();
  }
  
  const placeholder = getPlaceholderImage(article.imagePlaceholderId);

  return (
    <article className="max-w-4xl mx-auto">
      <header className="space-y-4 mb-8">
        <div className="space-y-2">
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                <Calendar className="h-4 w-4" />
                <span>{new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex items-center gap-1.5">
                <Folder className="h-4 w-4" />
                <span>{article.category}</span>
                </div>
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-primary font-headline">
                {article.title}
            </h1>
        </div>
        <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
        </div>
      </header>

      <div className="aspect-[16/9] relative w-full rounded-lg overflow-hidden mb-8">
          <Image 
            src={placeholder.imageUrl}
            alt={article.title}
            fill
            className="object-cover"
            data-ai-hint={placeholder.imageHint}
            priority
          />
      </div>

      <div
        className="prose prose-invert prose-lg max-w-none 
                   prose-h2:text-2xl prose-h2:font-bold prose-h2:text-primary prose-h2:font-headline
                   prose-h3:text-xl prose-h3:font-bold prose-h3:text-primary prose-h3:font-headline
                   prose-a:text-accent prose-a:transition-colors hover:prose-a:text-accent/80
                   prose-strong:text-primary-foreground
                   prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground
                   prose-ul:list-disc prose-ul:ml-6
                   prose-code:bg-card prose-code:text-accent prose-code:p-1 prose-code:rounded-sm"
        dangerouslySetInnerHTML={{ __html: article.content }}
      />
    </article>
  );
}
