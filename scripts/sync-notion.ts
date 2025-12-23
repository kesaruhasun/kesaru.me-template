/* eslint-disable @typescript-eslint/no-explicit-any */
import { Client } from '@notionhq/client';
import { NotionToMarkdown } from 'notion-to-md';
import fs from 'fs';
import path from 'path';
import https from 'https';
import dotenv from 'dotenv';
// import { getDatabaseItems } from '../src/lib/notion';

dotenv.config({ path: '.env.local' });

// Re-initialize client for script context (if needed distinct from app)
// We reuse the one from lib/notion but ensure env is loaded first
// Explicitly set a supported version or default to the library's default
const notion = new Client({
    auth: process.env.NOTION_TOKEN,
});
const n2m = new NotionToMarkdown({ notionClient: notion });

const CONTENT_DIR = path.join(process.cwd(), 'src/content/articles');
const PUBLIC_IMG_DIR = path.join(process.cwd(), 'public/images/articles');

// Ensure directories exist
if (!fs.existsSync(CONTENT_DIR)) {
    fs.mkdirSync(CONTENT_DIR, { recursive: true });
}
if (!fs.existsSync(PUBLIC_IMG_DIR)) {
    fs.mkdirSync(PUBLIC_IMG_DIR, { recursive: true });
}

async function downloadImage(url: string, filename: string): Promise<string> {
    const filepath = path.join(PUBLIC_IMG_DIR, filename);
    const publicPath = `/images/articles/${filename}`;

    return new Promise((resolve, reject) => {
        https.get(url, (res) => {
            if (res.statusCode === 200) {
                const file = fs.createWriteStream(filepath);
                res.pipe(file);
                file.on('finish', () => {
                    file.close();
                    console.log(`Downloaded image: ${filename}`);
                    resolve(publicPath);
                });
            } else {
                reject(new Error(`Failed to download image: ${res.statusCode}`));
            }
        }).on('error', (err) => {
            reject(err);
        });
    });
}

async function syncArticles() {
    console.log('🚀 Starting content sync from Notion...');

    try {
        const { getDatabaseItems } = await import('../src/lib/notion');
        const items = await getDatabaseItems();
        console.log(`Found ${items.length} published articles.`);

        for (const item of items) {
            if (!('properties' in item)) continue;

            const props: any = item.properties;
            const title = props.Title?.title[0]?.plain_text || 'Untitled';
            const slug = props.Slug?.rich_text[0]?.plain_text ||
                title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
            const date = props.Date?.date?.start || new Date().toISOString().split('T')[0];
            const category = props.Category?.select?.name || 'Uncategorized';
            const excerpt = props.Excerpt?.rich_text[0]?.plain_text || '';
            const tags = props.Tags?.multi_select?.map((t: any) => t.name) || [];
            const language = props.Language?.select?.name || 'English';

            console.log(`Processing: ${title} (${language})`);

            // Handle Cover Image
            let imagePlaceholderId = '';
            if (item.cover) {
                const coverUrl = item.cover.type === 'external' ? item.cover.external.url : item.cover.file.url;
                const ext = path.extname(coverUrl).split('?')[0] || '.jpg';
                const filename = `${slug}-cover${ext}`;

                try {
                    // We aren't setting imagePlaceholderId to the path directly because the existing
                    // code seems to use a lookup ID. For now, let's skip the lookup complexity
                    // and assume we might need to change how the mapping works, or just write
                    // the path into frontmatter if we update the article component.
                    // BUT, looking at existing `articles.ts`: `imagePlaceholderId` is expected.
                    // For this v1 sync, let's download the image and use the filename (minus ext) as ID,
                    // OR better, we might need to update the Article type to support direct `coverImage` path.
                    // Let's stick to the current schema for safety: we'll download it and use the slug as ID?
                    // Actually, let's add a new field `coverImage` to the frontmatter and update the `Article` type later if needed.
                    // For now, let's just download it.

                    await downloadImage(coverUrl, filename);
                    imagePlaceholderId = filename; // Use filename (with ext) as ID
                } catch (error) {
                    console.error(`Failed to download cover for ${slug}:`, error);
                }
            }

            // Convert Content to Markdown
            const mdblocks = await n2m.pageToMarkdown(item.id);
            const mdString = n2m.toMarkdownString(mdblocks);

            // Construct Frontmatter
            const frontmatter = [
                '---',
                `slug: '${slug}'`,
                `title: '${title.replace(/'/g, "''")}'`,
                `excerpt: '${excerpt.replace(/'/g, "''")}'`,
                `date: '${date}'`,
                `category: '${category}'`,
                `tags: [${tags.map((t: string) => `'${t}'`).join(', ')}]`,
                `imagePlaceholderId: '${imagePlaceholderId}'`,
                '---',
                '',
                mdString.parent
            ].join('\n');

            const filename = language === 'Sinhala' ? `${slug}.si.md` : `${slug}.md`;
            fs.writeFileSync(path.join(CONTENT_DIR, filename), frontmatter);
            console.log(`✅ Saved: ${filename}`);
        }

        console.log('✨ Sync complete!');

    } catch (error) {
        console.error('Error syncing Notion:', error);
        process.exit(1);
    }
}

syncArticles();
