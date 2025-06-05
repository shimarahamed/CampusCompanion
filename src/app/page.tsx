import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CalendarDays, BookOpen, Megaphone, Bot, Mail, ArrowRight } from 'lucide-react';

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
    title: 'Noticeboard',
    description: 'Stay updated with the latest announcements and news.',
    href: '/noticeboard',
    icon: Megaphone,
  },
  {
    title: 'AI Assistant',
    description: 'Get help with platform features from our smart AI chatbot.',
    href: '/ai-assistant',
    icon: Bot,
  },
  {
    title: 'Contact Information',
    description: 'Find support contacts for any questions or issues.',
    href: '/contact',
    icon: Mail,
  },
];

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="text-center py-12 md:py-20">
        <h1 className="font-headline text-4xl md:text-5xl font-bold mb-4">
          Welcome to Campus Companion
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
          Your central hub for all school-related activities, announcements, and resources. Manage your academic life with ease.
        </p>
      </section>

      <section className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature) => (
          <Card key={feature.title} className="flex flex-col_ hover:shadow-lg transition-shadow duration-300">
            <CardHeader className="flex flex-row items-center gap-4_ pb-2">
              <feature.icon className="h-10 w-10 text-primary mb-2" />
              <CardTitle className="font-headline text-2xl">{feature.title}</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
            <CardFooter>
              <Button asChild variant="outline" className="w-full">
                <Link href={feature.href} className="flex items-center justify-center gap-2">
                  {feature.title === 'Contact Information' ? 'View Contact Info' : `Go to ${feature.title}`}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </section>
    </div>
  );
}
