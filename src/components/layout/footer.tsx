import Link from 'next/link';
import { Gamepad2, Twitter, Linkedin, Github } from 'lucide-react';

const glowingIconHover = "hover:text-primary hover:drop-shadow-[0_0_5px_hsl(var(--primary))] transition-all duration-300";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <Gamepad2 className="h-8 w-8 text-primary" />
              <span className="text-2xl font-bold font-headline">Akiyam</span>
            </Link>
            <p className="text-muted-foreground">
              Crafting the future of digital interaction through innovative technology.
            </p>
            <div className="flex space-x-4">
              <Link href="#" aria-label="Twitter">
                <Twitter className={glowingIconHover} />
              </Link>
              <Link href="#" aria-label="LinkedIn">
                <Linkedin className={glowingIconHover} />
              </Link>
              <Link href="#" aria-label="GitHub">
                <Github className={glowingIconHover} />
              </Link>
            </div>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About Us</Link></li>
              <li><Link href="/services" className="text-muted-foreground hover:text-primary transition-colors">Services</Link></li>
              <li><Link href="/products" className="text-muted-foreground hover:text-primary transition-colors">Products</Link></li>
              <li><Link href="/careers" className="text-muted-foreground hover:text-primary transition-colors">Careers</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Services</h3>
            <ul className="space-y-2">
              <li><Link href="/services/game-development" className="text-muted-foreground hover:text-primary transition-colors">Game Development</Link></li>
              <li><Link href="/services/simulations" className="text-muted-foreground hover:text-primary transition-colors">Simulations</Link></li>
              <li><Link href="/services/ai-solutions" className="text-muted-foreground hover:text-primary transition-colors">AI Solutions</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-headline font-semibold mb-4">Contact</h3>
            <address className="not-italic text-muted-foreground space-y-2">
              <p>123 Innovation Drive<br />Tech City, TX 75001</p>
              <p>Email: <a href="mailto:contact@akiyam.com" className="hover:text-primary transition-colors">contact@akiyam.com</a></p>
              <p>Phone: <a href="tel:+1234567890" className="hover:text-primary transition-colors">(123) 456-7890</a></p>
            </address>
          </div>
        </div>
      </div>
      <div className="border-t border-border/50 py-6">
        <div className="container mx-auto px-4 text-center text-muted-foreground text-sm">
          &copy; {new Date().getFullYear()} Akiyam Solutions. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
