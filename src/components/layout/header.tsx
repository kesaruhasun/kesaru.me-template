'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Code, PanelLeft, Sun, Moon } from 'lucide-react';
import { NAV_LINKS } from '@/lib/data';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Switch } from '../ui/switch';
import { Label } from '../ui/label';

const Logo = () => (
  <Link href="/" className="flex items-center gap-2 group">
    <div className="p-2 bg-primary/20 text-primary rounded-lg group-hover:bg-primary/30 transition-colors">
      <Code className="h-6 w-6" />
    </div>
    <span className="text-xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors font-headline">
      Kesaru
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
          ? 'text-primary bg-primary/10'
          : 'text-muted-foreground hover:text-foreground'
      )}
    >
      {label}
    </Link>
  );
};

export function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-16 items-center justify-between">
        <div className="flex items-center gap-6">
          <Logo />
        </div>
        
        <nav className="hidden md:flex items-center gap-4">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.href} href={link.href} label={link.label} />
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2">
            <Label htmlFor="view-mode-toggle" className="text-sm text-muted-foreground">GUI</Label>
            <Switch id="view-mode-toggle" disabled aria-label="Toggle view mode" />
            <Label htmlFor="view-mode-toggle" className="text-sm text-muted-foreground">CLI</Label>
          </div>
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
                        className="text-lg font-medium text-foreground hover:text-primary"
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
