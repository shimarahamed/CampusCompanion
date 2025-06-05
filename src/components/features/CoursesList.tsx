
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tag, User, Clock, ArrowRight } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'quiz' | 'assignment';
  duration?: string; 
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  title:string;
  instructor: string;
  category: string;
  duration: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  content?: Module[];
}

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction to Programming',
    instructor: 'Dr. Ada Lovelace',
    category: 'Computer Science',
    duration: '8 weeks',
    description: 'Learn the fundamentals of programming using Python. No prior experience required.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'coding laptop',
    content: [
      {
        id: 'm1', title: 'Module 1: Getting Started', lessons: [
          { id: 'l1a', title: 'Welcome to Python', type: 'video', duration: '10 mins' },
          { id: 'l1b', title: 'Setting up your environment', type: 'reading', duration: '20 mins' },
          { id: 'l1c', title: 'Your First Python Program', type: 'assignment', duration: '45 mins' },
        ]
      },
      {
        id: 'm2', title: 'Module 2: Basic Concepts', lessons: [
          { id: 'l2a', title: 'Variables and Data Types', type: 'video', duration: '15 mins' },
          { id: 'l2b', title: 'Operators in Python', type: 'reading', duration: '25 mins' },
          { id: 'l2c', title: 'Control Flow (If/Else)', type: 'quiz', duration: '30 mins' },
        ]
      }
    ]
  },
  {
    id: '2',
    title: 'World History: Ancient Civilizations',
    instructor: 'Prof. Indiana Jones',
    category: 'History',
    duration: '12 weeks',
    description: 'Explore the rise and fall of ancient empires from Mesopotamia to Rome.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'ancient ruins',
    content: [
      {
        id: 'm1_hist', title: 'Module 1: Mesopotamia', lessons: [
          {id: 'l1_hist_a', title: 'Sumerians and Akkadians', type: 'video', duration: '20 mins'},
          {id: 'l1_hist_b', title: 'Hammurabi\'s Code', type: 'reading', duration: '30 mins'},
        ]
      },
      {
        id: 'm2_hist', title: 'Module 2: Ancient Egypt', lessons: [
          {id: 'l2_hist_a', title: 'Pharaohs and Pyramids', type: 'video', duration: '25 mins'},
          {id: 'l2_hist_b', title: 'Egyptian Mythology', type: 'quiz', duration: '30 mins'},
        ]
      }
    ]
  },
  {
    id: '3',
    title: 'Calculus I',
    instructor: 'Dr. Isaac Newton',
    category: 'Mathematics',
    duration: '10 weeks',
    description: 'An introduction to differential calculus, limits, and continuity.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'math equations',
    content: [
       {
        id: 'm1_calc', title: 'Module 1: Limits', lessons: [
          {id: 'l1_calc_a', title: 'Understanding Limits', type: 'video', duration: '30 mins'},
          {id: 'l1_calc_b', title: 'Limit Properties', type: 'reading', duration: '40 mins'},
          {id: 'l1_calc_c', title: 'Practice Problems: Limits', type: 'assignment', duration: '60 mins'},
        ]
      }
    ]
  },
  {
    id: '4',
    title: 'Creative Writing Workshop',
    instructor: 'Ms. Virginia Woolf',
    category: 'Literature',
    duration: '6 weeks',
    description: 'Develop your storytelling skills through various writing exercises and critiques.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'writing notebook',
    content: [
      {
        id: 'm1_writ', title: 'Module 1: Finding Your Voice', lessons: [
          {id: 'l1_writ_a', title: 'Character Development', type: 'video', duration: '20 mins'},
          {id: 'l1_writ_b', title: 'Plotting Your Story', type: 'reading', duration: '35 mins'},
        ]
      }
    ]
  },
];

export function CoursesList() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Available Courses</h1>
        <p className="text-muted-foreground mt-2">Expand your knowledge and skills with our diverse range of courses.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockCourses.map((course) => (
          <Card key={course.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative h-48 w-full">
              <Image
                src={course.imageUrl}
                alt={course.title}
                layout="fill"
                objectFit="cover"
                data-ai-hint={course.imageHint}
              />
            </div>
            <CardHeader>
              <CardTitle className="font-headline text-xl">{course.title}</CardTitle>
              <div className="flex items-center text-sm text-muted-foreground mt-1">
                <User className="h-4 w-4 mr-1" />
                {course.instructor}
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{course.description}</CardDescription>
              <div className="mt-3 flex flex-wrap gap-2">
                  <div className="flex items-center text-xs text-muted-foreground border px-2 py-1 rounded-full">
                    <Tag className="h-3 w-3 mr-1" /> {course.category}
                  </div>
                  <div className="flex items-center text-xs text-muted-foreground border px-2 py-1 rounded-full">
                    <Clock className="h-3 w-3 mr-1" /> {course.duration}
                  </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button asChild className="w-full">
                <Link href={`/courses/${course.id}`}>
                  View Course <ArrowRight className="h-4 w-4 ml-2" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
