import { SOCIAL_LINKS } from '@/lib/data';

export function Footer() {
  return (
    <footer className="border-t border-border/40 font-code">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 flex items-center justify-center gap-6 text-muted-foreground">
          {SOCIAL_LINKS.map((social, index) => (
            <a 
              key={social.name}
              href={social.url} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-primary transition-colors"
            >
              connect --{social.name.toLowerCase()}
            </a>
          ))}
      </div>
    </footer>
  );
}
