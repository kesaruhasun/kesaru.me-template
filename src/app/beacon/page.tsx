import { ContactForm } from '@/components/contact-form';
import { SOCIAL_LINKS } from '@/lib/data';
import { Button } from '@/components/ui/button';

export default function BeaconPage() {
  return (
    <div className="max-w-4xl mx-auto">
      <header className="text-center space-y-4">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-primary font-headline">
          Beacon
        </h1>
        <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
          Have a project in mind, a question, or just want to connect? Send a signal. I'm always open to discussing new ideas and opportunities.
        </p>
      </header>
      
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Send a Message</h2>
            <ContactForm />
        </div>
        <div className="space-y-6">
            <h2 className="text-2xl font-bold tracking-tight">Find Me Elsewhere</h2>
            <p className="text-muted-foreground">
                Connect with me on other platforms across the web.
            </p>
            <div className="space-y-4">
            {SOCIAL_LINKS.map((social) => (
                <a 
                    key={social.name}
                    href={social.url} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-4 p-4 rounded-lg bg-card hover:bg-secondary transition-colors"
                >
                    <social.icon className="h-8 w-8 text-primary" />
                    <div>
                        <p className="font-semibold text-foreground">{social.name}</p>
                        <p className="text-sm text-muted-foreground">Connect on {social.name}</p>
                    </div>
                </a>
            ))}
            </div>
        </div>
      </div>
    </div>
  );
}
