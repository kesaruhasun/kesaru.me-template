'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Code, PanelLeft, CodeXml } from 'lucide-react';
import { NAV_LINKS } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { useToast } from '@/hooks/use-toast';
import { siteConfig } from '@/config/site';

const Logo = () => (
  <Link href="/" className="flex items-center gap-2 group">
    <div className="text-primary rounded-lg transition-colors p-1.5 bg-primary/10">
      <Code className="h-5 w-5" />
    </div>
    <span className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors font-headline">
      {siteConfig.name}
    </span>
  </Link>
);

const NavLink = ({ href, label }: { href: string, label: string }) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        'px-3 py-2 rounded-md text-sm font-medium transition-colors',
        isActive
          ? 'text-primary'
          : 'text-muted-foreground hover:text-foreground'
      )}
    >
      {label}
    </Link>
  );
};

export function Header() {
  const { toast } = useToast();

  const handleTerminalModeClick = () => {
    toast({
      title: "Under Development",
      description: "The terminal mode website is currently under development with more features.",
    });
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Logo />
        </div>

        <nav className="hidden md:flex items-center gap-4">
          <NavLink href="/" label="Home" />
          <NavLink href="/ventures" label="Projects" />
          <NavLink href="/chronicles" label="Blog" />
          <NavLink href="/jokes" label="Jokes" />
          <NavLink href="/about" label="About" />
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" onClick={handleTerminalModeClick}>
            <CodeXml className="h-5 w-5" />
          </Button>
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <PanelLeft className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="p-6">
                  <Logo />
                  <div className="mt-8 flex flex-col gap-4">
                    {NAV_LINKS.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="text-lg font-medium text-foreground hover:text-primary capitalize"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
