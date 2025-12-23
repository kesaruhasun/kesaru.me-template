import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import html from 'remark-html';
import type { Article } from '@/types';

const articlesDirectory = path.join(process.cwd(), 'src/content/articles');

export function getAllArticlesSorted() {
  const fileNames = fs.readdirSync(articlesDirectory);
  const allArticlesData = fileNames
    .filter((fileName) => !fileName.endsWith('.si.md')) // Filter out Sinhala duplicates
    .map((fileName) => {
      const slug = fileName.replace(/\.md$/, '');
      const fullPath = path.join(articlesDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, 'utf8');
      const matterResult = matter(fileContents);

      const status = matterResult.data.status || 'Published'; // Default to Published for backward compatibility (manual files)

      return {
        slug,
        status,
        ...(matterResult.data as {
          title: string;
          date: string;
          excerpt: string;
          category: string;
          tags: string[];
          imagePlaceholderId: string;
        }),
      };
    })
    .filter((article) => article.status === 'Published'); // Only show Published articles

  return allArticlesData.sort((a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  });
}

export function getAllArticleSlugs() {
  const fileNames = fs.readdirSync(articlesDirectory);
  const paths: { slug: string[] }[] = [];

  fileNames.forEach((fileName) => {
    const fullPath = path.join(articlesDirectory, fileName);
    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const matterResult = matter(fileContents);
    const status = matterResult.data.status || 'Published';

    if (status !== 'Published') return; // Skip non-published for SSG

    if (fileName.endsWith('.si.md')) {
      // For Sinhala files, create path like /slug/sin
      const slug = fileName.replace(/\.si\.md$/, '');
      paths.push({ slug: [slug, 'sin'] });
    } else {
      // For English files, create path like /slug
      const slug = fileName.replace(/\.md$/, '');
      paths.push({ slug: [slug] });
    }
  });

  return paths;
}

export async function getArticleData(slug: string, lang: 'en' | 'si' = 'en'): Promise<(Article & { content: string, hasSinhala: boolean }) | null> {
  const slugWithExt = lang === 'si' ? `${slug}.si.md` : `${slug}.md`;
  const fullPath = path.join(articlesDirectory, slugWithExt);
  const sinhalaPath = path.join(articlesDirectory, `${slug}.si.md`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, 'utf8');
  const matterResult = matter(fileContents);

  const processedContent = await remark()
    .use(html)
    .process(matterResult.content);
  const content = processedContent.toString();

  const hasSinhala = fs.existsSync(sinhalaPath);

  return {
    slug,
    content,
    hasSinhala,
    ...(matterResult.data as {
      title: string;
      date: string;
      excerpt: string;
      category: string;
      tags: string[];
      imagePlaceholderId: string;
    }),
  };
}
