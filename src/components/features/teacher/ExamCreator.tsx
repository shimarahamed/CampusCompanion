"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileQuestion, PlusCircle, Library, Edit, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge";

const mockExams = [
    { id: 'exm1', title: 'Mid-Term Exam', course: 'History 101', date: '2024-09-01', status: 'Scheduled' },
    { id: 'exm2', title: 'Quiz 3: Algebra Basics', course: 'Mathematics 202', date: '2024-08-20', status: 'Completed' },
    { id: 'exm3', title: 'Final Practical Exam', course: 'Biology 101', date: '2024-10-15', status: 'Draft' },
];

export function ExamCreator() {
  const getStatusBadgeVariant = (status: string) => {
    switch(status) {
        case 'Scheduled': return 'secondary';
        case 'Completed': return 'default';
        case 'Draft': return 'outline';
        default: return 'default';
    }
  }

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <FileQuestion className="h-8 w-8 text-primary" /> Exam & Quiz Creator
        </CardTitle>
        <CardDescription>
          Design, schedule, and manage exams and quizzes for your classes using a question bank.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-8">
        <div className="flex justify-between items-center">
            <h3 className="text-xl font-headline">Existing Exams</h3>
            <div className="flex gap-2">
                <Button variant="outline">
                    <Library className="mr-2 h-4 w-4" /> Manage Question Bank
                </Button>
                 <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Create New Exam
                </Button>
            </div>
        </div>

        <Card>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Exam Title</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {mockExams.length > 0 ? mockExams.map((exam) => (
                        <TableRow key={exam.id}>
                            <TableCell className="font-medium">{exam.title}</TableCell>
                            <TableCell>{exam.course}</TableCell>
                            <TableCell>{exam.date}</TableCell>
                            <TableCell><Badge variant={getStatusBadgeVariant(exam.status)}>{exam.status}</Badge></TableCell>
                            <TableCell className="text-right">
                                <Button variant="ghost" size="icon"><Edit className="h-4 w-4" /></Button>
                                <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4" /></Button>
                            </TableCell>
                        </TableRow>
                    )) : (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center h-24">No exams created yet.</TableCell>
                        </TableRow>
                    )}
                </TableBody>
            </Table>
        </Card>
      </CardContent>
    </Card>
  );
}
