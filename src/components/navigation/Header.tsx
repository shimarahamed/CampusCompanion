
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavItem } from './NavItem';
import { Logo } from '@/components/icons/Logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu, CalendarDays, BookOpen, Megaphone, Bot, Mail, Settings, Users, GraduationCap, Briefcase, ChevronDown, UserCircle, Library } from 'lucide-react';

const mainNavLinks = [
  { href: '/calendar', label: 'Calendar', icon: CalendarDays },
  { href: '/courses', label: 'Courses', icon: BookOpen },
  { href: '/student/my-courses', label: 'My Courses', icon: Library },
  { href: '/noticeboard', label: 'Noticeboard', icon: Megaphone },
  { href: '/ai-assistant', label: 'AI Assistant', icon: Bot },
  { href: '/student/profile', label: 'My Profile', icon: UserCircle },
];

const adminNavLinks = [
  { href: '/admin/students', label: 'Student Details', icon: GraduationCap },
  { href: '/admin/teachers', label: 'Teacher Details', icon: Briefcase },
  // Add more admin links here as features are built
];


export function Header() {
  const pathname = usePathname();

  const renderNavItems = (links: typeof mainNavLinks, closeSheet?: () => void) => {
    return links.map((link) => (
      <NavItem
        key={link.href}
        href={link.href}
        label={link.label}
        icon={link.icon}
        isActive={pathname === link.href || (link.href.startsWith('/admin') && pathname.startsWith('/admin')) || (link.href === '/student/profile' && pathname === '/student/profile')}
        onClick={closeSheet}
      />
    ));
  };
  
  const renderAdminDropdownItems = (closeSheet?: () => void) => {
    return adminNavLinks.map((link) => (
      <DropdownMenuItem key={link.href} asChild>
        <Link href={link.href} className="flex items-center gap-2 w-full" onClick={closeSheet}>
          <link.icon className="h-4 w-4" />
          {link.label}
        </Link>
      </DropdownMenuItem>
    ));
  }


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" aria-label="Campus Companion Home">
          <Logo />
        </Link>
        <nav className="hidden md:flex items-center space-x-1">
          {renderNavItems(mainNavLinks)}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className={cn(
                'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
                 pathname.startsWith('/admin')
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-accent hover:text-accent-foreground'
              )}>
                <Settings className="h-4 w-4" />
                Admin
                <ChevronDown className="h-4 w-4 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Admin Panel</DropdownMenuLabel>
              <DropdownMenuSeparator />
              {renderAdminDropdownItems()}
            </DropdownMenuContent>
          </DropdownMenu>
           <Button variant="ghost" asChild>
                <Link href="/contact">
                    <Mail className="h-4 w-4" />
                    <span className='sr-only'>Contact Us</span>
                </Link>
            </Button>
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
                {renderNavItems(mainNavLinks, () => (document.querySelector('[data-radix-sheet-close]') as HTMLElement)?.click())}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                     <Button variant="ghost" className={cn(
                        'flex items-center justify-between gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors w-full mt-2',
                         pathname.startsWith('/admin')
                          ? 'bg-primary text-primary-foreground'
                          : 'text-foreground hover:bg-accent hover:text-accent-foreground'
                      )}>
                        <div className="flex items-center gap-2">
                          <Settings className="h-4 w-4" />
                          Admin
                        </div>
                        <ChevronDown className="h-4 w-4 opacity-50" />
                      </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-[calc(100vw-5rem)]" align="end">
                     <DropdownMenuLabel>Admin Panel</DropdownMenuLabel>
                     <DropdownMenuSeparator />
                     {renderAdminDropdownItems(() => (document.querySelector('[data-radix-sheet-close]') as HTMLElement)?.click())}
                  </DropdownMenuContent>
                </DropdownMenu>
                <div className='pt-2'>
                    <Button variant="outline" className='w-full' asChild>
                        <Link href="/contact" onClick={() => (document.querySelector('[data-radix-sheet-close]') as HTMLElement)?.click()}>
                            Contact Us
                        </Link>
                    </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

function cn(...inputs: Array<string | undefined | null | false | 0>): string {
  return inputs.filter(Boolean).join(' ');
}
