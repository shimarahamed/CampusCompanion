
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NavItem } from './NavItem';
import { Logo } from '@/components/icons/Logo';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, CalendarDays, BookOpen, Megaphone, Bot, Mail, Home, LogIn, LogOut, User as UserIcon } from 'lucide-react';
import { useUser } from '@/context/UserContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useRouter } from 'next/navigation';


const mainNavLinks = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/courses', label: 'Courses', icon: BookOpen },
  { href: '/calendar', label: 'Calendar', icon: CalendarDays },
  { href: '/noticeboard', label: 'Noticeboard', icon: Megaphone },
  { href: '/ai-assistant', label: 'AI Assistant', icon: Bot },
];

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useUser();

  const isNavItemActive = (href: string) => {
    if (href === '/') return pathname === href;
    return pathname.startsWith(href);
  }

  const handleLogout = () => {
    logout();
    router.push('/');
  }

  const getDashboardLink = () => {
    if (!user) return '/';
    switch(user.role) {
        case 'student': return '/student/profile';
        case 'teacher': return '/teacher/dashboard';
        case 'admin': return '/admin/dashboard';
        default: return '/';
    }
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
  
  const UserMenu = ({isMobile = false}: {isMobile?: boolean}) => {
    const closeSheet = isMobile ? () => (document.querySelector('[data-radix-sheet-close]') as HTMLElement)?.click() : undefined;

    const handleLogoutAndClose = () => {
        if(closeSheet) closeSheet();
        handleLogout();
    }
    
    if (user) {
        if (isMobile) {
            return (
                <div className='pt-4 border-t mt-4 w-full text-left'>
                     <div className="px-3 py-2">
                        <p className="font-medium">{user.name}</p>
                        <p className="text-sm text-muted-foreground capitalize">{user.role}</p>
                    </div>
                    <NavItem href={getDashboardLink()} label="My Dashboard" icon={UserIcon} onClick={closeSheet} />
                    <button onClick={handleLogoutAndClose} className="flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors w-full text-destructive hover:bg-destructive/10">
                        <LogOut className="h-4 w-4"/>
                        <span>Logout</span>
                    </button>
                </div>
            )
        }
        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="secondary">
                        <UserIcon className="mr-2"/> {user.name}
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>My Account ({user.role})</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                        <Link href={getDashboardLink()}>
                            <UserIcon className="mr-2"/> Go to Dashboard
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout} className="text-destructive focus:bg-destructive/10">
                        <LogOut className="mr-2"/> Logout
                    </DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        )
    }

    // User is not logged in
    if(isMobile) {
         return (
             <div className='pt-4 border-t mt-4'>
                <Button variant="default" className='w-full mb-2' asChild>
                    <Link href="/login" onClick={closeSheet}><LogIn className="mr-2"/> Login</Link>
                </Button>
                <Button variant="outline" className='w-full' asChild>
                    <Link href="/contact" onClick={closeSheet}><Mail className="mr-2"/> Contact Us</Link>
                </Button>
            </div>
         )
    }

    return (
         <>
            <Button variant="ghost" asChild>
                <Link href="/contact"><Mail className="h-4 w-4" /><span className='sr-only'>Contact Us</span></Link>
            </Button>
            <Button asChild>
            <Link href="/login"><LogIn className="mr-2"/>Login</Link>
            </Button>
        </>
    )

  }

  const NavMenu = ({isMobile = false}: {isMobile?: boolean}) => {
    const closeSheet = isMobile ? () => (document.querySelector('[data-radix-sheet-close]') as HTMLElement)?.click() : undefined;
    
    return (
        <>
            {renderNavItems(mainNavLinks, closeSheet)}
            {isMobile && <UserMenu isMobile={true}/>}
        </>
    );
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" aria-label="Campus Companion Home">
          <Logo />
        </Link>
        <div className="flex items-center gap-2">
            <nav className="hidden md:flex items-center space-x-1">
              {renderNavItems(mainNavLinks)}
            </nav>
            <div className="hidden md:flex items-center gap-2">
                <UserMenu />
            </div>
        </div>
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Open navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right">
              <div className="flex flex-col items-start space-y-1 p-4">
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
