'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Gamepad2, LayoutGrid } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';
import { services } from '@/lib/data';

const navLinks = [
  { href: '/', label: 'Home' },
  {
    href: '/services',
    label: 'Services',
    dropdown: [
      {
        href: '/services',
        label: 'All Services',
        icon: LayoutGrid
      },
      ...services.map(service => ({
        href: `/services/${service.slug}`,
        label: service.title,
        icon: service.icon
      }))
    ]
  },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/careers', label: 'Careers' },
];

const NavLink = ({ href, label, dropdown, closeSheet }: { href: string; label: string; dropdown?: any[], closeSheet?: () => void }) => {
  const pathname = usePathname();
  const isActive = pathname === href || (href !== '/' && pathname.startsWith(href));

  const linkClass = cn(
    'transition-colors font-medium text-foreground/80 hover:text-primary',
    isActive && 'text-primary'
  );

  const glowingIconHover = "group-hover:text-primary group-hover:drop-shadow-[0_0_5px_hsl(var(--primary))] transition-all duration-300";

  if (dropdown) {
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className={cn(linkClass, "flex items-center gap-1")}>
            {label}
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56">
          {dropdown.map((item, index) => (
             <React.Fragment key={item.href}>
              {item.label === "All Services" && <DropdownMenuSeparator className="my-1" />}
              <DropdownMenuItem asChild>
                <Link href={item.href} className="flex items-center gap-2 group">
                  <item.icon className={cn("h-4 w-4 text-muted-foreground", glowingIconHover)} />
                  <span className="group-hover:text-primary transition-colors">{item.label}</span>
                </Link>
              </DropdownMenuItem>
             </React.Fragment>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }

  return (
    <Link href={href} className={linkClass} onClick={closeSheet}>
      {label}
    </Link>
  );
};


export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      // Show navbar only when scrolled more than 50px
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full transition-all duration-300',
        isScrolled
          ? 'bg-background/80 backdrop-blur-sm border-b border-border'
          : 'bg-transparent border-b border-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Gamepad2 className="h-7 w-7 text-primary" />
            <span className="text-xl font-bold font-headline">Akiyam</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {navLinks.map((link) => (
              <NavLink key={link.href} {...link} />
            ))}
          </nav>
          <div className="md:hidden">
            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <div className="flex flex-col h-full">
                  <div className="flex items-center justify-between border-b pb-4">
                     <Link href="/" className="flex items-center gap-2">
                        <Gamepad2 className="h-7 w-7 text-primary" />
                        <span className="text-xl font-bold font-headline">Akiyam</span>
                      </Link>
                  </div>
                  <nav className="flex flex-col gap-6 mt-6">
                    {navLinks.map((link) => (
                       <div key={link.href} className="text-lg">
                        {link.dropdown ? (
                            <>
                                <h3 className="font-semibold text-muted-foreground mb-2 px-2">{link.label}</h3>
                                {link.dropdown.map(item => (
                                    <Link key={item.href} href={item.href} className="flex items-center gap-3 p-2 rounded-md hover:bg-accent" onClick={() => setIsMobileMenuOpen(false)}>
                                        <item.icon className="h-5 w-5 text-primary"/>
                                        {item.label}
                                    </Link>
                                ))}
                            </>
                        ) : (
                             <Link href={link.href} className="block p-2 rounded-md hover:bg-accent font-medium" onClick={() => setIsMobileMenuOpen(false)}>
                                {link.label}
                             </Link>
                        )}
                       </div>
                    ))}
                  </nav>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
