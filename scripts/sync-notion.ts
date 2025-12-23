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
        // 1. Get existing files to track what needs deletion
        const existingFiles = new Set(fs.readdirSync(CONTENT_DIR).filter(f => f.endsWith('.md')));
        const processedFiles = new Set<string>();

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
            const status = props.Status?.status?.name || 'Draft';

            console.log(`Processing: ${title} (${language}) - Status: ${status}`);

            // Handle Cover Image
            let imagePlaceholderId = '';
            if (item.cover) {
                const coverUrl = item.cover.type === 'external' ? item.cover.external.url : item.cover.file.url;
                const ext = path.extname(coverUrl).split('?')[0] || '.jpg';
                const filename = `${slug}-cover${ext}`;

                try {
                    await downloadImage(coverUrl, filename);
                    imagePlaceholderId = filename;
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
                `status: '${status}'`,
                '---',
                '',
                mdString.parent
            ].join('\n');

            const filename = language === 'Sinhala' ? `${slug}.si.md` : `${slug}.md`;
            fs.writeFileSync(path.join(CONTENT_DIR, filename), frontmatter);
            console.log(`✅ Saved: ${filename}`);

            // Mark as processed
            processedFiles.add(filename);
        }

        // 3. Delete files that were not processed
        // DELETION DISABLED BY USER REQUEST - SAFETY FIRST
        /*
        for (const file of existingFiles) {
            if (!processedFiles.has(file)) {
                const filePath = path.join(CONTENT_DIR, file);
                const content = fs.readFileSync(filePath, 'utf-8');
                
                // Check for protection flag
                if (content.includes('keep: true')) {
                    console.log(`🛡️ Skipping protected file: ${file}`);
                    continue;
                }

                console.log(`🗑️ Deleting obsolete file: ${file}`);
                fs.unlinkSync(filePath);
            }
        }
        */

        console.log('✨ Sync complete!');

    } catch (error) {
        console.error('Error syncing Notion:', error);
        process.exit(1);
    }
}

syncArticles();
