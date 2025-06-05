
import { CourseDetails } from '@/components/features/CourseDetails';
import { mockCourses, type Course } from '@/components/features/CoursesList'; // Assuming mockCourses is exported
import { notFound } from 'next/navigation';

interface CoursePageProps {
  params: {
    courseId: string;
  };
}

// This function would typically fetch data from a database or API
async function getCourseData(courseId: string): Promise<Course | undefined> {
  // Simulate API call
  return mockCourses.find(course => course.id === courseId);
}

export default async function CoursePage({ params }: CoursePageProps) {
  const course = await getCourseData(params.courseId);

  if (!course) {
    notFound(); // Or handle with a custom "course not found" component
  }

  return (
    <div>
      <CourseDetails course={course} />
    </div>
  );
}

// Optional: Generate static paths if you know all course IDs at build time
// export async function generateStaticParams() {
//   return mockCourses.map((course) => ({
//     courseId: course.id,
//   }));
// }
