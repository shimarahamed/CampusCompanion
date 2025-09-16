'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavItem } from './NavItem';
import { Logo } from '@/components/icons/Logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, CalendarDays, BookOpen, Megaphone, Bot, Mail, Home, LogIn } from 'lucide-react';

const mainNavLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/courses', label: 'Courses', icon: BookOpen },
  { href: '/calendar', label: 'Calendar', icon: CalendarDays },
  { href: '/noticeboard', label: 'Noticeboard', icon: Megaphone },
  { href: '/ai-assistant', label: 'AI Assistant', icon: Bot },
];

export function Header() {
  const pathname = usePathname();

  const isNavItemActive = (href: string) => {
    if (href === '/') return pathname === href;
    return pathname.startsWith(href);
  }

  const renderNavItems = (links: {href: string, label: string, icon: any}[], closeSheet?: () => void) => {
    return links.map((link) => (
      <NavItem
        key={link.href}
        href={link.href}
        label={link.label}
        icon={link.icon}
        isActive={isNavItemActive(link.href)}
        onClick={closeSheet}
      />
    ));
  };
  
  const NavMenu = ({isMobile = false}: {isMobile?: boolean}) => {
    const closeSheet = isMobile ? () => (document.querySelector('[data-radix-sheet-close]') as HTMLElement)?.click() : undefined;
    
    return (
        <>
            {renderNavItems(mainNavLinks, closeSheet)}

            {isMobile ? (
                <div className='pt-4 border-t mt-4'>
                    <Button variant="default" className='w-full mb-2' asChild>
                        <Link href="/login" onClick={closeSheet}><LogIn className="mr-2"/> Login</Link>
                    </Button>
                    <Button variant="outline" className='w-full' asChild>
                        <Link href="/contact" onClick={closeSheet}><Mail className="mr-2"/> Contact Us</Link>
                    </Button>
                </div>
            ) : (
                <>
                  <Button variant="ghost" asChild>
                      <Link href="/contact"><Mail className="h-4 w-4" /><span className='sr-only'>Contact Us</span></Link>
                  </Button>
                  <Button asChild>
                    <Link href="/login"><LogIn className="mr-2"/>Login</Link>
                  </Button>
                </>
            )}
        </>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" aria-label="Campus Companion Home">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center space-x-1">
          <NavMenu />
        </nav>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col space-y-1 p-4">
                <Link href="/" className="self-start mb-4" onClick={() => (document.querySelector('[data-radix-sheet-close]') as HTMLElement)?.click()}>
                  <Logo />
                </Link>
                <NavMenu isMobile={true} />
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
