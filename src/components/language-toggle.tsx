'use client';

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
  const linkText = currentLang === 'en' ? 'Read in සිංහල' : 'Read in English';

  return (
    <div className="flex justify-start my-4">
      <Link 
        href={targetUrl}
        className="px-4 py-2 text-sm font-medium rounded-md text-accent hover:bg-accent/10 transition-colors"
      >
        {linkText}
      </Link>
    </div>
  );
}
