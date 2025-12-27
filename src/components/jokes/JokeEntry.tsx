"use client";

import { useState } from "react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Copy, Check } from "lucide-react";
import { CommentSection } from "./CommentSection";

interface JokeEntryProps {
    id: string;
    setup: string;
    punchline: string;
    tags: string[];
    date: string;
    index: number;
}

export function JokeEntry({ id, setup, punchline, tags, date, index }: JokeEntryProps) {
    const [isRevealed, setIsRevealed] = useState(false);
    const [copied, setCopied] = useState(false);

    const handleCopy = (e: React.MouseEvent) => {
        e.stopPropagation();
        navigator.clipboard.writeText(`${setup}\n\n${punchline}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.4 }}
            className="group relative h-fit w-full overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 ease-in-out hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10"
        >
            <div
                onClick={() => setIsRevealed(true)}
                className={cn(
                    "cursor-pointer p-6 transition-colors duration-300 ease-in-out",
                    !isRevealed && "cursor-pointer"
                )}
            >
                {/* Setup */}
                <h3 className="mb-4 text-lg font-medium text-card-foreground leading-snug">
                    {setup}
                </h3>

                {/* Punchline Area */}
                <div className="relative">
                    {/* The Content */}
                    <div className={cn(
                        "relative z-10 text-base leading-relaxed text-muted-foreground whitespace-pre-wrap transition-all duration-300 ease-in-out will-change-filter",
                        isRevealed ? "filter-none text-card-foreground" : "blur-[8px] select-none opacity-50 grayscale"
                    )}>
                        {punchline}
                    </div>

                    {/* "Click to Reveal" Overlay (only visible when hidden) */}
                    {!isRevealed && (
                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center z-20 pointer-events-none">
                            <span className="inline-block rounded-full bg-secondary px-3 py-1 text-[10px] font-bold text-secondary-foreground border border-border uppercase tracking-[0.2em] shadow-sm">
                                Tap
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Footer / Actions */}
            <div className="px-6 py-4 bg-muted/30 flex flex-col gap-3 border-t border-border">
                <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                        <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{format(new Date(date), 'd MMM yy')}</span>
                        {tags.map(tag => (
                            <span key={tag} className="text-[10px] text-muted-foreground">#{tag}</span>
                        ))}
                    </div>

                    {isRevealed && (
                        <button
                            onClick={handleCopy}
                            className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors duration-200"
                            aria-label="Copy joke"
                        >
                            {copied ? <Check size={12} className="text-primary" /> : <Copy size={12} />}
                            <span className="sr-only">{copied ? 'Copied' : 'Copy'}</span>
                        </button>
                    )}
                </div>

                <CommentSection contentId={id} collectionName="jokes" title={setup} />
            </div>
        </motion.div>
    );
}
