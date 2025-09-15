import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, BookOpen, Megaphone, Bot, ArrowRight, UserCircle, Shield, Briefcase, Users } from 'lucide-react';

const features = [
  {
    title: 'School Calendar',
    description: 'View important dates, holidays, and school events.',
    href: '/calendar',
    icon: CalendarDays,
  },
  {
    title: 'Courses List',
    description: 'Explore available courses and enroll in new classes.',
    href: '/courses',
    icon: BookOpen,
  },
  {
    title: 'Student Portal',
    description: 'Access your grades, attendance, and academic progress.',
    href: '/student/profile',
    icon: UserCircle,
  },
  {
    title: 'Noticeboard',
    description: 'Stay updated with the latest announcements and news.',
    href: '/noticeboard',
    icon: Megaphone,
  },
  {
    title: 'Teacher Portal',
    description: 'Manage lesson plans, assignments, and student grades.',
    href: '/teacher/lesson-planning',
    icon: Briefcase,
  },
  {
    title: 'Parent Portal',
    description: 'View your child\'s progress and communicate with the school.',
    href: '/parent/portal',
    icon: Users,
  },
  {
    title: 'AI Assistant',
    description: 'Get help with platform features from our smart AI chatbot.',
    href: '/ai-assistant',
    icon: Bot,
  },
  {
    title: 'Admin Dashboard',
    description: 'Manage students, teachers, and school operations.',
    href: '/admin/dashboard',
    icon: Shield,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full text-center py-12 md:py-20 bg-card border-b rounded-lg shadow-sm mb-12">
        <h1 className="font-headline text-4xl md:text-6xl font-bold mb-4 text-primary">
          Welcome to Campus Companion
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto px-4">
          Your central hub for all school-related activities, announcements, and resources. Manage your academic life with ease and efficiency.
        </p>
        <div className="flex justify-center gap-4">
            <Button asChild size="lg">
                <Link href="/courses">Explore Courses</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
                <Link href="/student/profile">View My Profile</Link>
            </Button>
        </div>
      </section>

      <section className="w-full">
        <h2 className="text-3xl font-bold font-headline text-center mb-8">Quick Access</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => (
            <Card key={feature.title} className="flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <CardHeader className="flex flex-row items-start gap-4 pb-2">
                <div className="bg-primary/10 p-3 rounded-lg">
                    <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <div className='flex-1'>
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                </div>
                </CardHeader>
                <CardContent className="flex-grow">
                <CardDescription>{feature.description}</CardDescription>
                </CardContent>
                <CardFooter>
                <Button asChild variant="outline" className="w-full">
                    <Link href={feature.href} className="flex items-center justify-center gap-2">
                      Go to {feature.title}
                    <ArrowRight className="h-4 w-4" />
                    </Link>
                </Button>
                </CardFooter>
            </Card>
            ))}
        </div>
      </section>
    </div>
  );
}
