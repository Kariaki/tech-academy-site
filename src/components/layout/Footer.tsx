import Link from 'next/link';
import { BookOpenText } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-background">
      <div className="container mx-auto flex flex-col items-center justify-between gap-6 py-8 px-4 md:flex-row md:py-10">
        <div className="flex flex-col items-center gap-2 md:items-start">
          <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold text-primary">
            <BookOpenText className="h-6 w-6 text-accent" />
            Academia
          </Link>
          <p className="text-sm text-muted-foreground">Empowering Minds, Shaping Futures.</p>
        </div>
        <nav className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground md:gap-6">
          <Link href="/about-us" className="hover:text-primary transition-colors">About Us</Link>
          <Link href="/courses" className="hover:text-primary transition-colors">Courses</Link>
          <Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link>
          <Link href="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link>
          <Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link>
        </nav>
        <p className="text-center text-xs text-muted-foreground md:text-sm">
          &copy; {new Date().getFullYear()} Academia. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
