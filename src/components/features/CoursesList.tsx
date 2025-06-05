import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tag, User, Clock } from 'lucide-react';

interface Course {
  id: string;
  title: string;
  instructor: string;
  category: string;
  duration: string;
  description: string;
  imageUrl: string;
  imageHint: string;
}

const mockCourses: Course[] = [
  {
    id: '1',
    title: 'Introduction to Programming',
    instructor: 'Dr. Ada Lovelace',
    category: 'Computer Science',
    duration: '8 weeks',
    description: 'Learn the fundamentals of programming using Python. No prior experience required.',
    imageUrl: 'https://placehold.co/600x400.png',
    imageHint: 'coding laptop',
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
          <Card key={course.id} className="flex flex-col overflow-hidden_ hover:shadow-xl transition-shadow duration-300">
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
              <Button className="w-full">Enroll Now</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
