import Link from 'next/link';
import { BookOpenText, Mail, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 text-center md:grid-cols-4 md:text-left">
          {/* Branding */}
          <div className="flex flex-col items-center md:items-start">
            <Link href="/" className="flex items-center gap-2 font-headline text-lg font-bold text-white mb-2">
              <BookOpenText className="h-6 w-6 text-primary" />
              Baseten Africa
            </Link>
            <p className="text-sm text-gray-400">Learn Fast. Build Smart. Get Hired.</p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <nav className="flex flex-col gap-2 text-sm">
              <Link href="/about-us" className="hover:text-white transition-colors">About Us</Link>
              <Link href="/courses" className="hover:text-white transition-colors">Courses</Link>
              <Link href="/faq" className="hover:text-white transition-colors">FAQ</Link>
            </nav>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="font-semibold text-white mb-4">Contact Us</h3>
            <div className="flex flex-col gap-2 text-sm">
              <a href="mailto:admin@basetenafrica.com" className="flex items-center justify-center md:justify-start gap-2 hover:text-white transition-colors">
                <Mail className="h-4 w-4" />
                admin@basetenafrica.com
              </a>
              <a href="tel:+2349026353539" className="flex items-center justify-center md:justify-start gap-2 hover:text-white transition-colors">
                <Phone className="h-4 w-4" />
                +2349026353539
              </a>
            </div>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <nav className="flex flex-col gap-2 text-sm">
              <Link href="/terms-of-service" className="hover:text-white transition-colors">Terms of Service</Link>
              <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            </nav>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Baseten Africa. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
