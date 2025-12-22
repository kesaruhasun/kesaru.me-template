'use client';

import { Languages } from 'lucide-react';
import Link from 'next/link';

type LanguageToggleProps = {
  slug: string;
  hasSinhala: boolean;
  currentLang: 'en' | 'si';
};

export function LanguageToggle({ slug, hasSinhala, currentLang }: LanguageToggleProps) {
  if (currentLang === 'en' && !hasSinhala) {
    return null;
  }

  const targetUrl = currentLang === 'en' ? `/chronicles/${slug}/sin` : `/chronicles/${slug}`;
  const linkText = currentLang === 'en' ? 'සිංහලෙන් කියවන්න' : 'Read in English';

  return (
    <div className="flex justify-start my-6">
      <Link
        href={targetUrl}
        className="group flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-full border border-accent/20 bg-accent/5 text-accent hover:bg-accent/10 hover:border-accent/40 transition-all duration-300"
      >
        <Languages className="h-4 w-4 transition-transform group-hover:scale-110" />
        <span>{linkText}</span>
      </Link>
    </div>
  );
}
