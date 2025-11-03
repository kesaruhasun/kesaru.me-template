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
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M16.75 13.96c.25.13.41.2.52.39.11.19.18.42.18.66 0 .23-.06.45-.18.66-.12.21-.3.39-.52.52-.22.12-.47.18-.75.18-.28 0-.56-.06-.85-.18-.29-.12-.56-.29-.82-.51-.26-.22-.5-.49-.72-.81-.22-.32-.4-.68-.52-1.07-.13-.39-.19-.79-.19-1.21 0-.41.06-.81.18-1.21s.29-.75.51-1.07.48-.6.8-.86.69-.47 1.07-.63c.39-.16.78-.24 1.19-.24.41 0 .8.08 1.18.24.38.16.72.39 1.01.68.29.29.53.63.71.99.18.37.27.76.27 1.18 0 .42-.09.82-.27 1.18-.18.37-.42.69-.71.99zm-4.43-5.22c-.22 0-.43.04-.63.13-.2.09-.38.21-.52.36-.14.15-.26.33-.36.52-.09.2-.14.41-.14.63s.05.43.14.63c.09.2.22.38.36.52.14.14.32.26.52.36.2.09.41.14.63.14.22 0 .43-.05.63-.14.2-.09.38-.22.52-.36.14-.14.26-.32.36-.52.09-.2.14-.41.14-.63s-.05-.43-.14-.63a1.84 1.84 0 0 0-.88-.88c-.2-.09-.41-.13-.63-.13zm4.43 5.22c-.13 0-.25-.02-.37-.06-.12-.04-.23-.1-.33-.18a.85.85 0 0 1-.25-.29c-.06-.11-.1-.23-.1-.36s.03-.25.1-.36c.07-.11.16-.2.28-.26.12-.07.25-.1.39-.1s.27.03.39.1c.12.07.21.15.28.26.07.11.1.23.1.36s-.03.25-.1.36a.85.85 0 0 1-.25.29c-.1.08-.21.14-.33.18-.12.04-.24.06-.37.06zM12 2.04c-5.5 0-9.96 4.46-9.96 9.96 0 1.77.46 3.43 1.28 4.88L2.07 21l4.13-1.25c1.45.77 3.07 1.2 4.8 1.2h.01c5.5 0 9.96-4.46 9.96-9.96 0-5.49-4.46-9.96-9.96-9.96z"/>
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
