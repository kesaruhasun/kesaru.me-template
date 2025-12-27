import fs from 'fs';
import path from 'path';

export interface Joke {
    id: string;
    setup: string;
    punchline: string;
    tags: string[];
    date: string;
    status?: string;
}

export async function getJokes(): Promise<Joke[]> {
    const filePath = path.join(process.cwd(), 'src/content/jokes.json');

    if (fs.existsSync(filePath)) {
        try {
            const fileContent = fs.readFileSync(filePath, 'utf-8');
            return JSON.parse(fileContent);
        } catch (e) {
            console.error("Error parsing jokes.json", e);
        }
    }

    // Fallback / Demo Data if no sync happened yet
    return [
        {
            id: "demo-1",
            setup: "Why do programmers prefer dark mode?",
            punchline: "Because light attracts bugs.",
            tags: ["Dev", "Classic"],
            date: new Date().toISOString()
        },
        {
            id: "demo-2",
            setup: "How many programmers does it take to change a light bulb?",
            punchline: "None. It's a hardware problem.",
            tags: ["Hardware", "Logic"],
            date: new Date(Date.now() - 86400000).toISOString()
        },
        {
            id: "demo-3",
            setup: "A SQL query walks into a bar, walks up to two tables and asks...",
            punchline: "Can I join you?",
            tags: ["SQL", "Dad Joke"],
            date: new Date(Date.now() - 172800000).toISOString()
        }
    ];
}

export async function getLatestJokes(count: number = 3): Promise<Joke[]> {
    const jokes = await getJokes();
    // Sort by date desc just in case, though usually pre-sorted
    return jokes
        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
        .slice(0, count);
}
