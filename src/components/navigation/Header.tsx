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
import { Menu, CalendarDays, BookOpen, Megaphone, Bot, Mail, Settings, Users, GraduationCap, Briefcase, ChevronDown, UserCircle, Library, LayoutDashboard, BarChart2, FileText, BookMarked, Edit2, Shield } from 'lucide-react';

const mainNavLinks = [
  { href: '/calendar', label: 'Calendar', icon: CalendarDays },
  { href: '/courses', label: 'Courses', icon: BookOpen },
  { href: '/noticeboard', label: 'Noticeboard', icon: Megaphone },
  { href: '/ai-assistant', label: 'AI Assistant', icon: Bot },
];

const studentNavLinks = [
  { href: '/student/profile', label: 'My Profile', icon: UserCircle },
  { href: '/student/my-courses', label: 'My Courses', icon: Library },
]

const teacherNavLinks = [
  { href: '/teacher/lesson-planning', label: 'Lesson Planning', icon: BookMarked },
  { href: '/teacher/assignments', label: 'Assignments', icon: Edit2 },
];

const adminNavLinks = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/students', label: 'Student Details', icon: GraduationCap },
  { href: '/admin/teachers', label: 'Teacher Details', icon: Briefcase },
  { href: '/admin/admissions', label: 'Admissions', icon: FileText },
  { href: '/admin/teacher-effectiveness', label: 'Effectiveness', icon: BarChart2 },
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
  
  const renderDropdownItems = (links: {href: string, label: string, icon: any}[], closeSheet?: () => void) => {
    return links.map((link) => (
      <DropdownMenuItem key={link.href} asChild>
        <Link href={link.href} className="flex items-center gap-2 w-full" onClick={closeSheet}>
          <link.icon className="h-4 w-4" />
          {link.label}
        </Link>
      </DropdownMenuItem>
    ));
  }

  const NavMenu = ({isMobile = false}: {isMobile?: boolean}) => {
    const closeSheet = isMobile ? () => (document.querySelector('[data-radix-sheet-close]') as HTMLElement)?.click() : undefined;
    
    const studentDropdownTrigger = (
        <Button variant="ghost" className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
            isMobile && 'justify-between w-full mt-2',
            isNavItemActive('/student') ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-accent hover:text-accent-foreground'
        )}>
            <div className='flex items-center gap-2'><GraduationCap className="h-4 w-4" /> Student</div>
            <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
    );

    const teacherDropdownTrigger = (
        <Button variant="ghost" className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
            isMobile && 'justify-between w-full mt-2',
            isNavItemActive('/teacher') ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-accent hover:text-accent-foreground'
        )}>
            <div className='flex items-center gap-2'><Briefcase className="h-4 w-4" /> Teacher</div>
            <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
    );

     const adminDropdownTrigger = (
        <Button variant="ghost" className={cn(
            'flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors',
            isMobile && 'justify-between w-full mt-2',
            isNavItemActive('/admin') ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-accent hover:text-accent-foreground'
        )}>
            <div className='flex items-center gap-2'><Shield className="h-4 w-4" /> Admin</div>
            <ChevronDown className="h-4 w-4 opacity-50" />
        </Button>
    );

    return (
        <>
            {renderNavItems(mainNavLinks, closeSheet)}

            {/* Student Dropdown */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>{studentDropdownTrigger}</DropdownMenuTrigger>
                <DropdownMenuContent align="end" className={isMobile ? "w-[calc(100vw-5rem)]" : ""}>
                    <DropdownMenuLabel>Student Portal</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {renderDropdownItems(studentNavLinks, closeSheet)}
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Teacher Dropdown */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>{teacherDropdownTrigger}</DropdownMenuTrigger>
                <DropdownMenuContent align="end" className={isMobile ? "w-[calc(100vw-5rem)]" : ""}>
                    <DropdownMenuLabel>Teacher Portal</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {renderDropdownItems(teacherNavLinks, closeSheet)}
                </DropdownMenuContent>
            </DropdownMenu>

            {/* Parent Link */}
            <NavItem href="/parent/portal" label="Parent Portal" icon={Users} isActive={isNavItemActive('/parent/portal')} onClick={closeSheet} />

            {/* Admin Dropdown */}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>{adminDropdownTrigger}</DropdownMenuTrigger>
                <DropdownMenuContent align="end" className={isMobile ? "w-[calc(100vw-5rem)]" : ""}>
                    <DropdownMenuLabel>Admin Panel</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {renderDropdownItems(adminNavLinks, closeSheet)}
                </DropdownMenuContent>
            </DropdownMenu>

            {isMobile ? (
                <div className='pt-2'>
                    <Button variant="outline" className='w-full' asChild>
                        <Link href="/contact" onClick={closeSheet}>Contact Us</Link>
                    </Button>
                </div>
            ) : (
                <Button variant="ghost" asChild>
                    <Link href="/contact"><Mail className="h-4 w-4" /><span className='sr-only'>Contact Us</span></Link>
                </Button>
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

function cn(...inputs: Array<string | undefined | null | false | 0>): string {
  return inputs.filter(Boolean).join(' ');
}
