import { getJokes } from "@/lib/jokes";
import { Metadata } from 'next';
import { JokeEntry } from "@/components/jokes/JokeEntry";

export const metadata: Metadata = {
    title: 'Jokes (Kernel Panic) | Kesaru',
    description: 'A glitched log of developer humor.',
};

export default async function JokesPage() {
    const jokes = await getJokes();

    return (
        <div className="space-y-16">
            <div className="text-center pt-10 px-4">
                <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tighter mb-6 text-foreground">
                    The Archive
                </h1>
                <p className="text-muted-foreground max-w-md mx-auto leading-relaxed text-lg">
                    A collection of puns, stories, and occasional nonsense.
                    <br className="hidden md:block" />
                    Click to reveal the punchlines.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
                {jokes.map((joke: any, index: number) => (
                    <JokeEntry
                        key={joke.id}
                        index={index}
                        {...joke}
                    />
                ))}
            </div>

            {jokes.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                    The archive is empty.
                </div>
            )}
        </div>
    );
}
