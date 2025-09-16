
"use client"; 

import type { Course } from '@/components/features/CoursesList';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { User, Clock, Tag, BookOpen, Video, FileText, HelpCircle, Edit2, ChevronLeft, CheckCircle } from 'lucide-react';
import { useUser } from '@/context/UserContext';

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
  const { user, enrollInCourse } = useUser();
  const isEnrolled = user?.role === 'student' && user.enrolledCourseIds.includes(course.id);

  const handleEnroll = () => {
    if (user?.role === 'student') {
        enrollInCourse(course.id);
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <Button variant="outline" asChild>
          <Link href="/courses">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Courses
          </Link>
        </Button>
        {user?.role === 'student' && (
           isEnrolled ? (
                <Button asChild className="w-full md:w-auto" size="lg">
                    <Link href="/student/my-courses">
                        <CheckCircle className="mr-2 h-5 w-5"/> Go to Course
                    </Link>
                </Button>
           ) : (
                <Button className="w-full md:w-auto" size="lg" onClick={handleEnroll}>
                    Enroll in this Course
                </Button>
           )
        )}
      </div>


      <Card className="overflow-hidden shadow-xl">
        <div className="relative h-64 w-full md:h-80">
          <Image
            src={course.imageUrl}
            alt={course.title}
            fill
            className="object-cover"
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
    </div>
  );
}
