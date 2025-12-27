/* eslint-disable @typescript-eslint/no-explicit-any */
import { Client } from '@notionhq/client';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

if (!process.env.NOTION_TOKEN) {
    throw new Error('NOTION_TOKEN is missing in .env.local');
}

// Default to the main DB ID if specific one is missing, but warn the user
const JOKES_DATABASE_ID = process.env.NOTION_JOKES_DATABASE_ID || process.env.NOTION_DATABASE_ID;

if (!JOKES_DATABASE_ID) {
    throw new Error('NOTION_JOKES_DATABASE_ID (or NOTION_DATABASE_ID) is missing.');
}

const notion = new Client({
    auth: process.env.NOTION_TOKEN,
});

console.log('DEBUG: notion keys:', Object.keys(notion));
if (notion.databases) {
    console.log('DEBUG: notion.databases keys:', Object.keys(notion.databases));
} else {
    console.log('DEBUG: notion.databases is undefined');
}

const OUTPUT_FILE = path.join(process.cwd(), 'src/content/jokes.json');
const CONTENT_DIR = path.dirname(OUTPUT_FILE);

if (!fs.existsSync(CONTENT_DIR)) {
    fs.mkdirSync(CONTENT_DIR, { recursive: true });
}

async function syncJokes() {
    console.log('🤡 Syncing Jokes from Notion...');
    console.log(`📡 Database ID: ${JOKES_DATABASE_ID}`);

    try {
        // Step 1: Get Data Source ID
        const db = await notion.databases.retrieve({ database_id: JOKES_DATABASE_ID });
        const dataSourceId = (db as any).data_sources?.[0]?.id;

        if (!dataSourceId) {
            console.warn('⚠️ No data source found. Trying standard database query fallback...');
            // Fallback to standard query if data source is missing (just in case)
            // But based on debug, notion.databases.query might likely fail too if not present.
            // We will assume data source paradigm is required if query is missing.
        }

        let response;
        if (dataSourceId) {
            console.log(`Using Data Source ID: ${dataSourceId}`);
            response = await (notion as any).dataSources.query({
                data_source_id: dataSourceId,
                filter: {
                    property: 'Status',
                    status: {
                        equals: 'Published', // "Status" property provided by user
                    },
                },
                sorts: [
                    {
                        timestamp: 'created_time',
                        direction: 'descending',
                    },
                ],
            });
        } else {
            // Fallback attempt (though we know it might fail based on logs)
            // @ts-ignore
            response = await notion.databases.query({
                database_id: JOKES_DATABASE_ID,
                filter: {
                    property: 'Status',
                    status: {
                        equals: 'Published',
                    },
                },
            });
        }

        const jokes = response.results.map((item: any) => {
            const props = item.properties;

            // Extract Setup (Property: Name)
            const setup = props.Name?.title?.[0]?.plain_text ||
                'Untitled Joke';

            // Extract Body/Punchline (Property: Body) - Joined Rich Text
            const getRichText = (richTextArr: any[]) => {
                if (!richTextArr || !Array.isArray(richTextArr)) return '';
                return richTextArr.map(t => t.plain_text).join('');
            };

            const punchline = getRichText(props.Body?.rich_text) ||
                '';

            // Extract Tags (Property: Tags)
            const tags = props.Tags?.multi_select?.map((t: any) => t.name) || [];

            return {
                id: item.id,
                setup,
                punchline,
                tags,
                date: item.created_time,
            };
        });

        if (jokes.length === 0) {
            console.log('⚠️ No jokes found in Notion. Adding a placeholder joke for testing.');
            jokes.push({
                id: 'placeholder-chicken',
                setup: 'The Chicken and the Library',
                punchline: 'A chicken walked into a public library, marched up to the desk and said, “Book, book, book, book.”\n\nSo, the librarian handed the bird a book, the chicken accepted it and then left.\n\nTen minutes later, the chicken returned, threw the book on the desk and said, “Book, book, book, book.”\n\nOnce again the librarian handed the chicken a book, the chicken accepted it, and then left.\n\nTen minutes later, the chicken was back again! It marched up to the librarian, threw the book on the desk, then said, “Book, book, book, book.”\n\nThe librarian handed the chicken a third book, but this time decided to follow the bird. She watched the chicken hurry down the street and stop at a pond, where there was a frog sitting on a lily pad.\n\nThe chicken showed the book to the frog, but the frog just shook its head and said, “Read it, read it, read it, read it.”',
                tags: ['Story', 'Classic'],
                date: new Date().toISOString(),
            });
        }

        fs.writeFileSync(OUTPUT_FILE, JSON.stringify(jokes, null, 2));
        console.log(`✅ Synced ${jokes.length} jokes to src/content/jokes.json`);

    } catch (error) {
        console.error('❌ Error syncing jokes:', error);
        // Don't exit 1, just log error so build doesn't fail if DB setup is wrong
        console.warn('⚠️ Make sure your Notion DB has "Status", "Name/Setup" and "Punchline" properties.');
    }
}

syncJokes();
