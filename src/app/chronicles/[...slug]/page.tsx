import { notFound } from 'next/navigation';
import { Badge } from '@/components/ui/badge';
import { Calendar, Folder } from 'lucide-react';
import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import type { Metadata } from 'next';
import { ShareButton } from '@/components/share-button';
import { getArticleData, getAllArticleSlugs } from '@/lib/articles';
import { LanguageToggle } from '@/components/language-toggle';
import { cn } from '@/lib/utils';
import { CommentSection } from '@/components/jokes/CommentSection';

type ArticlePageProps = {
  params: Promise<{
    slug: string[];
  }>;
};

export function generateStaticParams() {
  const paths = getAllArticleSlugs();
  return paths;
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug: slugParam } = await params;
  const [slug, lang] = slugParam;
  const article = await getArticleData(slug, lang === 'sin' ? 'si' : 'en');

  if (!article) {
    return {
      title: 'Article Not Found',
    };
  }

  const placeholder = getPlaceholderImage(article.imagePlaceholderId);
  const siteUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:9002';

  const ogImageUrl = placeholder.imageUrl.startsWith('http')
    ? placeholder.imageUrl
    : new URL(placeholder.imageUrl, siteUrl).toString();


  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
      url: `/chronicles/${article.slug}`,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.excerpt,
      images: [ogImageUrl],
    },
  };
}


export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug: slugParam } = await params;
  const [slug, lang] = slugParam;
  const currentLang = lang === 'sin' ? 'si' : 'en';

  const article = await getArticleData(slug, currentLang);

  if (!article) {
    if (currentLang === 'si') {
      return (
        <div className="flex items-center justify-center text-center h-64">
          <div className="p-8 bg-card rounded-lg shadow-lg">
            <h1 className="text-2xl font-bold text-destructive">දෝෂයකි!</h1>
            <p className="mt-2 text-muted-foreground">"Sinhala version is not setup yet."</p>
          </div>
        </div>
      );
    }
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
              <span>{new Date(article.date).toLocaleDateString(currentLang === 'si' ? 'si-LK' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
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
        <div className="flex items-center justify-between">
          <div className="flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
          </div>
          <ShareButton title={article.title} />
        </div>
      </header>

      <div className="mb-6">
        <LanguageToggle
          slug={slug}
          hasSinhala={article.hasSinhala}
          currentLang={currentLang}
        />
      </div>

      <div className="relative w-full rounded-lg overflow-hidden mb-8">
        <Image
          src={placeholder.imageUrl}
          alt={article.title}
          width={1200}
          height={675}
          className="w-full h-auto object-contain"
          data-ai-hint={placeholder.imageHint}
          priority
        />
      </div>

      <div
        className={cn(
          "prose prose-invert prose-lg max-w-none prose-headings:text-primary prose-headings:font-headline prose-headings:font-bold prose-h2:text-3xl prose-h3:text-2xl prose-h4:text-xl prose-a:text-accent prose-a:transition-colors hover:prose-a:text-accent/80 prose-strong:text-primary prose-blockquote:border-l-primary prose-blockquote:text-muted-foreground prose-ul:list-disc prose-ul:ml-6 prose-code:bg-card prose-code:text-accent prose-code:p-1 prose-code:rounded-sm",
          currentLang === 'si' && 'prose-si'
        )}
        dangerouslySetInnerHTML={{ __html: article.content }}
      />

      <div className="mt-16 mb-20">
        <h3 className="text-xl font-headline font-bold mb-4 text-foreground">Comments</h3>
        <CommentSection contentId={slug} collectionName="articles" title={article.title} variant="article" />
      </div>
    </article>
  );
}
