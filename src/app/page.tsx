import { CoursesList } from '@/components/features/CoursesList';

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      <section className="w-full text-center py-12 md:py-20 bg-card border-b rounded-lg shadow-sm mb-12">
        <h1 className="font-headline text-4xl md:text-6xl font-bold mb-4 text-primary">
          Welcome to Campus Companion
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-3xl mx-auto px-4">
          Your all-in-one school management system. Explore our available courses below.
        </p>
      </section>

      <section className="w-full">
        <CoursesList />
      </section>
    </div>
  );
}
