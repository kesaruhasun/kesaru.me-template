import { Client } from '@notionhq/client';

if (!process.env.NOTION_TOKEN) {
    throw new Error('NOTION_TOKEN environment variable is not defined');
}

if (!process.env.NOTION_DATABASE_ID) {
    throw new Error('NOTION_DATABASE_ID environment variable is not defined');
}

export const notion = new Client({
    auth: process.env.NOTION_TOKEN,
});

export const databaseId = process.env.NOTION_DATABASE_ID.split('?')[0];

export async function getDatabaseItems() {
    try {
        // Step 1: Get the Data Source ID from the Database container
        const db = await notion.databases.retrieve({ database_id: databaseId });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const dataSourceId = (db as any).data_sources?.[0]?.id;

        if (!dataSourceId) {
            throw new Error('No data source found in this database. Ensure it is a valid 2025-version database.');
        }

        // Step 2: Query the Data Source
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const response = await (notion as any).dataSources.query({
            data_source_id: dataSourceId,
            filter: {
                or: [
                    {
                        property: 'Status',
                        status: {
                            equals: 'Published',
                        },
                    },
                    {
                        property: 'Status',
                        status: {
                            equals: 'Draft', // Also fetch drafts so we can sync them as 'hidden'
                        },
                    },
                    {
                        property: 'Status',
                        status: {
                            equals: 'Not published', // Covering user's specific status name if needed, or just remove filter entirely?
                        },
                    }
                ]
            },
            sorts: [
                {
                    property: 'Date',
                    direction: 'descending',
                },
            ],
        });
        return response.results;
    } catch (error) {
        console.error('Error querying Notion:', error);
        throw error;
    }
}

export async function getPageBlocks(pageId: string) {
    const response = await notion.blocks.children.list({
        block_id: pageId,
    });
    return response.results;
}
