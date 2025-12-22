import type { Metadata } from 'next';
import { GoogleAnalytics } from '@next/third-parties/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { Inter, Source_Code_Pro } from 'next/font/google';
import { cn } from '@/lib/utils';


const fontBody = Inter({
  subsets: ['latin'],
  variable: '--font-body',
});

const fontHeadline = Source_Code_Pro({
  subsets: ['latin'],
  variable: '--font-headline',
});

const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="20" fill="hsl(132 83% 85%)" /><path d="M66.6 75L91.6 50L66.6 25M33.3 25L8.3 50L33.3 75" stroke="hsl(132 83% 25%)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>`;
const faviconDataUrl = `data:image/svg+xml;base64,${btoa(faviconSvg)}`;

export const metadata: Metadata = {
  title: 'Kesaru - The Variable',
  description: 'The personal portfolio of Kesaru.',
  icons: {
    icon: faviconDataUrl,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn("font-body antialiased bg-background text-foreground min-h-screen flex flex-col [background-image:radial-gradient(ellipse_100%_50%_at_50%_0%,rgba(132,204,22,0.1),transparent)]", fontBody.variable, fontHeadline.variable)}>
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
        <Footer />
        <Toaster />
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS_ID || ""} />
      </body>
    </html>
  );
}
