import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { GraduationCap, Briefcase, FileText, BarChart2, ArrowRight, Library } from "lucide-react";

const dashboardLinks = [
    {
        title: "Manage Students",
        description: "View and manage all student records.",
        href: "/admin/students",
        icon: GraduationCap,
    },
    {
        title: "Manage Teachers",
        description: "View and manage all teacher records.",
        href: "/admin/teachers",
        icon: Briefcase,
    },
    {
        title: "Admissions",
        description: "Handle new student admissions and applications.",
        href: "/admin/admissions",
        icon: FileText,
    },
    {
        title: "Teacher Effectiveness",
        description: "Analyze teacher performance and student feedback.",
        href: "/admin/teacher-effectiveness",
        icon: BarChart2,
    },
    {
        title: "Curriculum Management",
        description: "Oversee and manage the school's curriculum and lesson plans.",
        href: "/admin/curriculum",
        icon: Library,
    }
];

export function AdminDashboard() {
  return (
    <div className="space-y-8">
        <div className="text-center">
            <h1 className="font-headline text-3xl md:text-4xl font-bold">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-2">Your central hub for managing Campus Companion.</p>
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
