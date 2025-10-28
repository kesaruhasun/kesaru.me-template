import Link from 'next/link';
import { Code } from 'lucide-react';
import { SOCIAL_LINKS } from '@/lib/data';
import { Button } from '../ui/button';

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <Code className="h-5 w-5 text-primary" />
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Kesaru. All Rights Reserved.
          </p>
        </div>
        <div className="flex items-center gap-2">
          {SOCIAL_LINKS.map((social) => (
            <Button key={social.name} variant="ghost" size="icon" asChild>
              <a href={social.url} target="_blank" rel="noopener noreferrer" aria-label={social.name}>
                <social.icon className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors" />
              </a>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
