import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { BookMarked, Edit2, Users, FileQuestion, ArrowRight } from "lucide-react";

const dashboardLinks = [
    {
        title: "Lesson Planning",
        description: "Plan lessons, attach resources, and map to curriculum standards.",
        href: "/teacher/lesson-planning",
        icon: BookMarked,
    },
    {
        title: "Assignment Management",
        description: "Create, distribute, grade assignments, and check for plagiarism.",
        href: "/teacher/assignments",
        icon: Edit2,
    },
    {
        title: "Manage Students & Groups",
        description: "View student analytics and organize class groups.",
        href: "/teacher/students",
        icon: Users,
    },
    {
        title: "Exam & Quiz Creator",
        description: "Design exams using a question bank and view analytics.",
        href: "/teacher/exams",
        icon: FileQuestion,
    }
];

export function TeacherDashboard() {
  return (
    <div className="space-y-8">
        <div className="text-center">
            <h1 className="font-headline text-3xl md:text-4xl font-bold">Teacher Dashboard</h1>
            <p className="text-muted-foreground mt-2">Your central hub for managing your classes and students.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dashboardLinks.map(link => (
                 <Card key={link.href} className="flex flex-col hover:shadow-lg transition-shadow">
                    <CardHeader className="flex flex-row items-center gap-4">
                        <div className="p-3 bg-primary/10 rounded-lg">
                           <link.icon className="h-8 w-8 text-primary" />
                        </div>
                        <div className="flex-1">
                            <CardTitle className="font-headline text-xl">{link.title}</CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <CardDescription>{link.description}</CardDescription>
                    </CardContent>
                    <CardFooter>
                        <Button asChild variant="outline" className="w-full">
                            <Link href={link.href}>
                                Go to {link.title} <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </CardFooter>
                 </Card>
            ))}
        </div>
    </div>
  );
}
