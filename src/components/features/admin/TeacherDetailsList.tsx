
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Briefcase, BookOpen, Mail, Phone } from "lucide-react"; // Changed User to Briefcase for teachers

interface Teacher {
  id: string;
  name: string;
  avatarUrl?: string;
  avatarFallback: string;
  department: string;
  subject: string;
  email: string;
  phone: string;
  status: 'Active' | 'On Leave' | 'Resigned';
}

const mockTeachers: Teacher[] = [
  {
    id: 'tch2001',
    name: 'Dr. Alan Turing',
    avatarUrl: 'https://placehold.co/40x40.png',
    avatarFallback: 'AT',
    department: 'Computer Science',
    subject: 'Algorithms',
    email: 'alan.t@example.edu',
    phone: '555-0201',
    status: 'Active',
  },
  {
    id: 'tch2002',
    name: 'Prof. Marie Curie',
    avatarFallback: 'MC',
    department: 'Physics',
    subject: 'Radiology',
    email: 'marie.c@example.edu',
    phone: '555-0202',
    status: 'Active',
  },
  {
    id: 'tch2003',
    name: 'Mr. William Shakespeare',
    avatarUrl: 'https://placehold.co/40x40.png',
    avatarFallback: 'WS',
    department: 'Literature',
    subject: 'English',
    email: 'will.s@example.edu',
    phone: '555-0203',
    status: 'On Leave',
  },
  {
    id: 'tch2004',
    name: 'Ms. Ada Lovelace',
    avatarFallback: 'AL',
    department: 'Mathematics',
    subject: 'Calculus',
    email: 'ada.l@example.edu',
    phone: '555-0204',
    status: 'Resigned',
  },
];

export function TeacherDetailsList() {
    const getStatusBadgeVariant = (status: Teacher['status']) => {
    switch (status) {
      case 'Active': return 'default';
      case 'On Leave': return 'secondary';
      case 'Resigned': return 'destructive';
      default: return 'default';
    }
  };

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <Briefcase className="h-8 w-8 text-primary" /> Teacher Details
        </CardTitle>
        <CardDescription>Manage and view teacher information.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Avatar</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Department</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockTeachers.map((teacher) => (
              <TableRow key={teacher.id}>
                <TableCell>
                  <Avatar>
                    {teacher.avatarUrl && <AvatarImage src={teacher.avatarUrl} alt={teacher.name} data-ai-hint="person face" />}
                    <AvatarFallback>{teacher.avatarFallback}</AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell className="font-medium">{teacher.name}</TableCell>
                <TableCell>{teacher.department}</TableCell>
                <TableCell>{teacher.subject}</TableCell>
                <TableCell>{teacher.email}</TableCell>
                <TableCell>{teacher.phone}</TableCell>
                <TableCell>
                  <Badge variant={getStatusBadgeVariant(teacher.status)}>{teacher.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
