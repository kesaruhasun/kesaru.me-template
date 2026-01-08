import { SOCIAL_LINKS } from '@/lib/data';
import { Button } from '../ui/button';
import Link from 'next/link';
import { siteConfig } from '@/config/site';

export function Footer() {
  return (
    <footer className="border-t border-border/40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-6 text-muted-foreground">
        <p className="text-sm">&copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved.</p>
        <div className="flex gap-2">
          {SOCIAL_LINKS.map((social) => (
            <Button key={social.name} variant="ghost" size="icon" asChild>
              <Link href={social.url} target="_blank" rel="noopener noreferrer">
                <social.icon className="h-5 w-5" />
              </Link>
            </Button>
          ))}
        </div>
      </div>
    </footer>
  );
}
