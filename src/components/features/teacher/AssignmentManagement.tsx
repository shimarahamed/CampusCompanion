"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, FileText, CheckCircle, AlertCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const mockAssignments = [
    {
        id: 'asg1',
        title: 'History of Ancient Rome Essay',
        course: 'History 101',
        dueDate: '2024-08-15',
        submissions: 28,
        totalStudents: 30,
        plagiarismStatus: '1 Minor Flag',
    },
    {
        id: 'asg2',
        title: 'Algebra II - Problem Set 5',
        course: 'Mathematics 202',
        dueDate: '2024-08-10',
        submissions: 30,
        totalStudents: 30,
        plagiarismStatus: 'Clean',
    },
    {
        id: 'asg3',
        title: 'Biology Lab Report: Photosynthesis',
        course: 'Biology 101',
        dueDate: '2024-08-12',
        submissions: 25,
        totalStudents: 28,
        plagiarismStatus: 'Clean',
    }
];

export function AssignmentManagement() {
  const getPlagiarismBadgeVariant = (status: string) => {
    if (status === 'Clean') return 'default';
    return 'destructive';
  }

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <FileText className="h-8 w-8 text-primary" /> Assignment Management
        </CardTitle>
        <CardDescription>
          Create, distribute, and grade assignments with AI-powered tools and plagiarism checks.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-end mb-4">
            <Button>
                <PlusCircle className="mr-2 h-4 w-4"/> Create New Assignment
            </Button>
        </div>
        <Card>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Due Date</TableHead>
                        <TableHead>Submissions</TableHead>
                        <TableHead>Plagiarism Check</TableHead>
                        <TableHead>Actions</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {mockAssignments.map((asg) => (
                        <TableRow key={asg.id}>
                            <TableCell className="font-medium">{asg.title}</TableCell>
                            <TableCell>{asg.course}</TableCell>
                            <TableCell>{asg.dueDate}</TableCell>
                            <TableCell>
                                <div className="flex flex-col">
                                    <span>{asg.submissions}/{asg.totalStudents}</span>
                                    <Progress value={(asg.submissions/asg.totalStudents) * 100} className="h-2 mt-1" />
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={getPlagiarismBadgeVariant(asg.plagiarismStatus)}>
                                    {asg.plagiarismStatus === 'Clean' ? <CheckCircle className="mr-1 h-3 w-3" /> : <AlertCircle className="mr-1 h-3 w-3" />}
                                    {asg.plagiarismStatus}
                                </Badge>
                            </TableCell>
                            <TableCell>
                                <Button variant="outline" size="sm">Grade Submissions</Button>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </Card>

      </CardContent>
    </Card>
  );
}
