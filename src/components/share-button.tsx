'use client';

import { useState, useEffect } from 'react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Share2, Copy, Check } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const XIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M18 6 6 18"/><path d="m6 6 12 12"/>
    </svg>
);

const FacebookIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
);

const WhatsAppIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
        <path d="M21.44 12.02a9.93 9.93 0 0 0-9.45-9.45A9.93 9.93 0 0 0 2.56 12.02c0 5.48 4.45 9.93 9.93 9.93 1.77 0 3.43-.46 4.88-1.28l4.03 1.25-1.28-3.9a9.93 9.93 0 0 0 1.3-4.9z"/>
        <path d="M9.1 14.83c.36.6.86 1.13 1.48 1.51.62.38 1.32.58 2.05.58.73 0 1.43-.2 2.05-.58.62-.38 1.12-.91 1.48-1.51.36-.6.54-1.29.54-2.02 0-.73-.18-1.42-.54-2.02-.36-.6-.86-1.13-1.48-1.51-.62-.38-1.32-.58-2.05-.58-.73 0-1.43.2-2.05.58-.62.38-1.12.91-1.48 1.51-.36.6-.54 1.29-.54 2.02 0 .73.18 1.42.54 2.02z"/>
    </svg>
);

type ShareButtonProps = {
  title: string;
};

export function ShareButton({ title }: ShareButtonProps) {
  const { toast } = useToast();
  const [url, setUrl] = useState('');
  const [isCopied, setIsCopied] = useState(false);

  useEffect(() => {
    // Ensure this runs only on the client
    setUrl(window.location.href);
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      toast({
        title: 'Link Copied!',
        description: 'The article URL has been copied to your clipboard.',
      });
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      toast({
        variant: 'destructive',
        title: 'Copy Failed',
        description: 'Could not copy the link. Please try again.',
      });
    }
  };

  const shareLinks = {
    x: `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(title + ' ' + url)}`,
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline" size="icon">
          <Share2 className="h-5 w-5" />
          <span className="sr-only">Share Post</span>
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto">
        <div className="flex items-center gap-4">
          <Button variant="outline" size="icon" asChild>
            <a href={shareLinks.x} target="_blank" rel="noopener noreferrer" aria-label="Share on X">
              <XIcon />
            </a>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">
              <FacebookIcon />
            </a>
          </Button>
          <Button variant="outline" size="icon" asChild>
            <a href={shareLinks.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="Share on WhatsApp">
              <WhatsAppIcon />
            </a>
          </Button>
          <Button variant="outline" size="icon" onClick={handleCopy} aria-label="Copy link">
            {isCopied ? <Check className="h-5 w-5 text-primary" /> : <Copy className="h-5 w-5" />}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
}
