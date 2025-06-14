'use client';

import Link from 'next/link';
import { BookOpenText, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/courses', label: 'Courses' },
  { href: '/about-us', label: 'About Us' },
  { href: '/why-choose-us', label: 'Why Choose Us' },
  { href: '/register', label: 'Register', isButton: true },
  // { href: '/dashboard/learner', label: 'Learner Dashboard' }, // Example for later
  // { href: '/dashboard/admin', label: 'Admin Dashboard' }, // Example for later
];

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-headline text-xl font-bold text-primary">
          <BookOpenText className="h-7 w-7 text-accent" />
          Academia
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
          {navLinks.map(({ href, label, isButton }) =>
            isButton ? (
              <Button key={href} asChild variant="default" size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href={href}>{label}</Link>
              </Button>
            ) : (
              <Link
                key={href}
                href={href}
                className={cn(
                  "transition-colors hover:text-accent",
                  pathname === href ? "text-accent font-semibold" : "text-foreground/80"
                )}
              >
                {label}
              </Link>
            )
          )}
        </nav>

        {/* Mobile Navigation */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[340px] p-6 bg-background">
              <div className="flex flex-col space-y-6">
                <Link href="/" className="flex items-center gap-2 text-lg font-bold text-primary" onClick={() => setIsMobileMenuOpen(false)}>
                  <BookOpenText className="h-6 w-6 text-accent" />
                  Academia
                </Link>
                <nav className="flex flex-col space-y-4">
                  {navLinks.map(({ href, label, isButton }) => (
                     <SheetClose asChild key={href}>
                        {isButton ? (
                           <Button asChild variant="default" className="w-full bg-accent hover:bg-accent/90 text-accent-foreground">
                             <Link href={href}>{label}</Link>
                           </Button>
                         ) : (
                           <Link
                             href={href}
                             className={cn(
                               "text-lg transition-colors hover:text-accent",
                               pathname === href ? "text-accent font-semibold" : "text-foreground/80"
                             )}
                           >
                             {label}
                           </Link>
                         )}
                     </SheetClose>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
