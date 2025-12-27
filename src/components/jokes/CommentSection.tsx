"use client";

import { useState, useEffect } from "react";
import { db } from "@/lib/firebase";
import { collection, addDoc, query, orderBy, onSnapshot, serverTimestamp, Timestamp } from "firebase/firestore";
import { MessageSquare, Send, User } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface Comment {
    id: string;
    name: string;
    message: string;
    createdAt: Timestamp;
}

interface CommentSectionProps {
    contentId: string;
    collectionName?: string; // e.g. "jokes" or "articles"
    title?: string; // For notification context
    variant?: 'card' | 'article';
}

export function CommentSection({ contentId, collectionName = "jokes", title, variant = 'card' }: CommentSectionProps) {
    // If it's an article, maybe default to open? Or keep closed but style it bigger? 
    // Let's keep closed but make the trigger bigger for articles.
    const [isOpen, setIsOpen] = useState(false);
    const [comments, setComments] = useState<Comment[]>([]);
    const [newName, setNewName] = useState("");
    const [newMessage, setNewMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Subscribe to comments
    useEffect(() => {
        if (!contentId) return;

        const q = query(
            collection(db, collectionName, contentId, "comments"),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const msgs = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            })) as Comment[];
            setComments(msgs);
        });

        return () => unsubscribe();
    }, [contentId, collectionName]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        setLoading(true);
        const author = newName.trim() || "Anonymous";
        const message = newMessage.trim();

        try {
            await addDoc(collection(db, collectionName, contentId, "comments"), {
                name: author,
                message: message,
                createdAt: serverTimestamp(),
            });

            setNewMessage("");

            // Trigger Notification
            const notificationPayload = {
                title: title || contentId,
                author: author,
                message: message
            };

            fetch('/api/comments/notify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(notificationPayload)
            }).catch(err => console.error("Notification failed", err));

        } catch (error: any) {
            console.error("Error posting comment:", error);
            alert("Database Error: " + error.message);
        } finally {
            setLoading(false);
        }
    };

    const isArticle = variant === 'article';

    return (
        <div className={cn(
            "border-t border-border",
            isArticle ? "mt-8 pt-8" : "mt-4 pt-4"
        )}>
            <button
                onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }}
                className={cn(
                    "flex items-center gap-2 hover:text-foreground transition-colors",
                    isArticle ? "text-sm text-foreground font-medium mb-4" : "text-xs text-muted-foreground px-1"
                )}
            >
                <MessageSquare size={isArticle ? 18 : 14} />
                <span>
                    {comments.length > 0
                        ? `${comments.length} Comments`
                        : isArticle ? "Start the discussion" : "Add Comment"}
                </span>
            </button>

            <AnimatePresence initial={false}>
                {isOpen && ( // Maybe always show for article if we want? Let's stick to toggle but smoother
                    <motion.div
                        initial={isOpen ? { height: 0, opacity: 0 } : false}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                    >
                        <div className={cn("pt-4", !isArticle && "px-1")} onClick={e => e.stopPropagation()}>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="flex flex-col gap-3 mb-8">
                                <div className="flex flex-col md:flex-row gap-3">
                                    <input
                                        type="text"
                                        placeholder="Name (Optional)"
                                        value={newName}
                                        onChange={e => setNewName(e.target.value)}
                                        className="bg-card border border-border rounded-md px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors w-full md:w-1/3"
                                    />
                                    {/* In Card mode, inputs are row. In Article, maybe keep row for name? */}
                                </div>

                                <div className="flex gap-2">
                                    {isArticle ? (
                                        <textarea
                                            placeholder="Write your thoughts..."
                                            value={newMessage}
                                            onChange={e => setNewMessage(e.target.value)}
                                            rows={3}
                                            className="flex-1 bg-card border border-border rounded-md px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors resize-none"
                                        />
                                    ) : (
                                        <input
                                            type="text"
                                            placeholder="Write a comment..."
                                            value={newMessage}
                                            onChange={e => setNewMessage(e.target.value)}
                                            className="flex-1 bg-card border border-border rounded px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
                                        />
                                    )}

                                    <button
                                        type="submit"
                                        disabled={loading || !newMessage.trim()}
                                        className={cn(
                                            "bg-primary/10 hover:bg-primary/20 disabled:opacity-50 text-primary rounded transition-colors flex items-center justify-center",
                                            isArticle ? "px-4 h-auto" : "p-2"
                                        )}
                                    >
                                        <Send size={isArticle ? 20 : 16} />
                                    </button>
                                </div>
                            </form>

                            {/* List */}
                            <div className="space-y-6 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                {comments.map((comment) => (
                                    <div key={comment.id} className="text-sm border-b border-border/50 pb-4 last:border-0 animation-fade-in">
                                        <div className="flex items-center gap-3 mb-2">
                                            <div className={cn("rounded-full flex items-center justify-center", isArticle ? "bg-muted w-8 h-8" : "bg-muted p-1 w-6 h-6")}>
                                                <User size={isArticle ? 16 : 10} className="text-muted-foreground" />
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="font-medium text-foreground text-xs md:text-sm">{comment.name}</span>
                                                <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                                                    {comment.createdAt ? format(comment.createdAt.toDate(), 'd MMM yy') : 'Just now'}
                                                </span>
                                            </div>
                                        </div>
                                        <p className={cn("text-muted-foreground leading-relaxed whitespace-pre-wrap", isArticle ? "pl-11 text-sm" : "pl-7 text-xs")}>
                                            {comment.message}
                                        </p>
                                    </div>
                                ))}

                                {comments.length === 0 && (
                                    <div className="text-center text-muted-foreground text-sm py-8 italic bg-muted/20 rounded-lg">
                                        No comments yet. Be the first to add your voice.
                                    </div>
                                )}
                            </div>

                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
