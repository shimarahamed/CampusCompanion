import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { GraduationCap, Briefcase, Shield, ArrowRight } from 'lucide-react';

const portals = [
  {
    title: 'Student Portal',
    description: 'Access your courses, grades, and profile.',
    href: '/student/profile',
    icon: GraduationCap,
  },
  {
    title: 'Teacher Portal',
    description: 'Manage lesson plans, assignments, and grades.',
    href: '/teacher/lesson-planning',
    icon: Briefcase,
  },
  {
    title: 'Admin Portal',
    description: 'Oversee school operations, students, and staff.',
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
          Your all-in-one school management system. Please select your portal to continue.
        </p>
      </section>

      <section className="w-full max-w-4xl">
        <h2 className="text-3xl font-bold font-headline text-center mb-8">Select Your Portal</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {portals.map((portal) => (
            <Card key={portal.title} className="flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                <CardHeader className="flex flex-row items-start gap-4 pb-4">
                  <div className="bg-primary/10 p-3 rounded-lg">
                      <portal.icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className='flex-1'>
                      <CardTitle className="font-headline text-xl">{portal.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="flex-grow">
                  <CardDescription>{portal.description}</CardDescription>
                </CardContent>
                <CardContent>
                  <Button asChild className="w-full">
                      <Link href={portal.href} className="flex items-center justify-center gap-2">
                        Go to Portal
                      <ArrowRight className="h-4 w-4" />
                      </Link>
                  </Button>
                </CardContent>
            </Card>
            ))}
        </div>
      </section>
    </div>
  );
}
