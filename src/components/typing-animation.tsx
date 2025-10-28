"use client";

import { useState, useEffect } from 'react';

const words = [
  "Software Architect",
  "Creative Technologist",
  "Web3 Enthusiast",
  "UI/UX Designer",
];

export function TypingAnimation({ text: staticText, className }: { text?: string, className?: string}) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState('');

  useEffect(() => {
    if (staticText) {
        let timeout: NodeJS.Timeout;
        if (text.length < staticText.length) {
            timeout = setTimeout(() => {
                setText(staticText.substring(0, text.length + 1));
            }, 50);
        }
        return () => clearTimeout(timeout);
    }

    if (subIndex === words[index].length + 1 && !isDeleting) {
      setTimeout(() => setIsDeleting(true), 1000);
      return;
    }

    if (subIndex === 0 && isDeleting) {
      setIsDeleting(false);
      setIndex((prev) => (prev + 1) % words.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (isDeleting ? -1 : 1));
      setText(words[index].substring(0, subIndex));
    }, isDeleting ? 75 : 150);

    return () => clearTimeout(timeout);
  }, [subIndex, index, isDeleting, staticText, text]);


  return (
    <span className={`font-code text-primary ${className}`}>
      {text}
      <span className="animate-ping">_</span>
    </span>
  );
}
