
"use client"; // Accordion and potentially other interactive elements need client components

import type { Course } from '@/components/features/CoursesList'; // Re-use the Course type
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { User, Clock, Tag, BookOpen, Video, FileText, HelpCircle, Edit2, ChevronLeft } from 'lucide-react';

interface CourseDetailsProps {
  course: Course;
}

const getLessonIcon = (type: string) => {
  switch (type) {
    case 'video': return <Video className="h-5 w-5 text-primary mr-2 flex-shrink-0" />;
    case 'reading': return <FileText className="h-5 w-5 text-primary mr-2 flex-shrink-0" />;
    case 'quiz': return <HelpCircle className="h-5 w-5 text-primary mr-2 flex-shrink-0" />;
    case 'assignment': return <Edit2 className="h-5 w-5 text-primary mr-2 flex-shrink-0" />;
    default: return <BookOpen className="h-5 w-5 text-primary mr-2 flex-shrink-0" />;
  }
};

export function CourseDetails({ course }: CourseDetailsProps) {
  return (
    <div className="max-w-4xl mx-auto">
      <Button variant="outline" asChild className="mb-6">
        <Link href="/courses">
          <ChevronLeft className="h-4 w-4 mr-2" />
          Back to Courses
        </Link>
      </Button>

      <Card className="overflow-hidden shadow-xl">
        <div className="relative h-64 w-full md:h-80">
          <Image
            src={course.imageUrl}
            alt={course.title}
            layout="fill"
            objectFit="cover"
            data-ai-hint={course.imageHint}
          />
        </div>
        <CardHeader>
          <CardTitle className="font-headline text-3xl md:text-4xl">{course.title}</CardTitle>
          <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground mt-2">
            <div className="flex items-center">
              <User className="h-4 w-4 mr-1.5" />
              {course.instructor}
            </div>
            <div className="flex items-center">
              <Tag className="h-4 w-4 mr-1.5" />
              {course.category}
            </div>
            <div className="flex items-center">
              <Clock className="h-4 w-4 mr-1.5" />
              {course.duration}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <CardDescription className="text-base">{course.description}</CardDescription>
        </CardContent>
      </Card>

      <div className="mt-8">
        <h2 className="font-headline text-2xl md:text-3xl mb-4">Course Content</h2>
        {course.content && course.content.length > 0 ? (
          <Accordion type="single" collapsible className="w-full">
            {course.content.map((module, moduleIndex) => (
              <AccordionItem value={`module-${module.id}`} key={module.id}>
                <AccordionTrigger className="text-xl font-semibold hover:no-underline">
                  Module {moduleIndex + 1}: {module.title}
                </AccordionTrigger>
                <AccordionContent>
                  <ul className="space-y-3 pt-2 pl-2">
                    {module.lessons.map((lesson) => (
                      <li key={lesson.id} className="flex items-center p-3 bg-card border rounded-md hover:shadow-sm transition-shadow">
                        {getLessonIcon(lesson.type)}
                        <span className="flex-grow">{lesson.title}</span>
                        {lesson.duration && (
                          <span className="text-xs text-muted-foreground ml-4">{lesson.duration}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <p className="text-muted-foreground">No course content available yet. Check back soon!</p>
        )}
      </div>
       <CardFooter className="mt-8">
            <Button className="w-full md:w-auto" size="lg" asChild>
                <Link href="/student/my-courses">
                    Enroll in this Course
                </Link>
            </Button>
       </CardFooter>
    </div>
  );
}
