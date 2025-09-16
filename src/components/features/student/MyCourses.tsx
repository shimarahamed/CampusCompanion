
"use client";

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { BookOpen, ArrowRight } from "lucide-react";
import { mockCourses, type Course } from '@/components/features/CoursesList';
import { useUser } from '@/context/UserContext';
import { useMemo } from 'react';


// Function to calculate mock progress
const calculateProgress = (course: Course): number => {
    if (!course.content || course.content.length === 0) return 0;
    const totalLessons = course.content.reduce((acc, module) => acc + module.lessons.length, 0);
    // Simulate some lessons completed. We'll use a hash of the course ID to make it deterministic.
    const completedLessons = (parseInt(course.id, 16) % (totalLessons + 1));
    return totalLessons > 0 ? (completedLessons / totalLessons) * 100 : 0;
}

export function MyCourses() {
  const { user } = useUser();

  const enrolledCourses = useMemo(() => {
    if (user?.role === 'student') {
        return mockCourses.filter(course => user.enrolledCourseIds.includes(course.id));
    }
    return [];
  }, [user]);

  return (
    <div className="space-y-8">
       <div className="text-center">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">My Enrolled Courses</h1>
        <p className="text-muted-foreground mt-2">Continue your learning journey and track your progress.</p>
      </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {enrolledCourses.length > 0 ? (
          enrolledCourses.map((course) => {
            const progress = calculateProgress(course);
            return (
              <Card key={course.id} className="flex flex-col hover:shadow-xl transition-shadow duration-300">
                <CardHeader>
                  <CardTitle className="font-headline text-xl">{course.title}</CardTitle>
                  <CardDescription>by {course.instructor}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                        <p className="text-sm font-medium">Progress</p>
                        <p className="text-sm text-muted-foreground">{Math.round(progress)}%</p>
                    </div>
                    <Progress value={progress} className="h-2" />
                  </div>
                  <p className="text-sm text-muted-foreground pt-2">{course.description.substring(0, 100)}...</p>
                </CardContent>
                <CardFooter>
                    <Button asChild className="w-full">
                        <Link href={`/courses/${course.id}`}>
                            Go to Course <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
              </Card>
            )
          })
        ) : (
          <div className="col-span-full text-center py-12">
            <BookOpen className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">You are not enrolled in any courses yet.</h3>
            <p className="mt-1 text-sm text-muted-foreground">Explore our course catalog to get started.</p>
            <Button asChild className="mt-4">
              <Link href="/courses">Explore Courses</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
