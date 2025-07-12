import Link from "next/link";
import { Facebook, Twitter, Linkedin, Code } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 text-2xl font-headline font-bold text-primary">
               <Code className="h-8 w-8 text-accent" />
               Afrikode
            </Link>
            <p className="text-sm">Innovative Tech Solutions for Africa's future.</p>
          </div>
          <div>
            <h3 className="text-lg font-headline font-semibold text-primary mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/about" className="hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/board" className="hover:text-primary transition-colors">Board</Link></li>
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-headline font-semibold text-primary mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li>123 Tech Avenue, Accra, Ghana</li>
              <li>+233 12 345 6789</li>
              <li>contact@afrikode.com</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-headline font-semibold text-primary mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <Link href="#" className="text-accent hover:text-primary transition-colors"><Facebook /></Link>
              <Link href="#" className="text-accent hover:text-primary transition-colors"><Twitter /></Link>
              <Link href="#" className="text-accent hover:text-primary transition-colors"><Linkedin /></Link>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-border text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Afrikode Solutions Hub. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
