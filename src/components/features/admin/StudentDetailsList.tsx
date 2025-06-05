
"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { User, Calendar, GraduationCap, Mail, Phone } from "lucide-react";

interface Student {
  id: string;
  name: string;
  avatarUrl?: string;
  avatarFallback: string;
  grade: string;
  enrollmentDate: string;
  email: string;
  phone: string;
  status: 'Active' | 'Inactive' | 'Graduated';
}

const mockStudents: Student[] = [
  {
    id: 'std1001',
    name: 'Alice Johnson',
    avatarFallback: 'AJ',
    grade: '10th Grade',
    enrollmentDate: '2022-08-15',
    email: 'alice.j@example.com',
    phone: '555-0101',
    status: 'Active',
  },
  {
    id: 'std1002',
    name: 'Bob Smith',
    avatarUrl: 'https://placehold.co/40x40.png',
    avatarFallback: 'BS',
    grade: '11th Grade',
    enrollmentDate: '2021-09-01',
    email: 'bob.s@example.com',
    phone: '555-0102',
    status: 'Active',
  },
  {
    id: 'std1003',
    name: 'Carol White',
    avatarFallback: 'CW',
    grade: '12th Grade',
    enrollmentDate: '2020-08-20',
    email: 'carol.w@example.com',
    phone: '555-0103',
    status: 'Graduated',
  },
  {
    id: 'std1004',
    name: 'David Brown',
    avatarUrl: 'https://placehold.co/40x40.png',
    avatarFallback: 'DB',
    grade: '9th Grade',
    enrollmentDate: '2023-08-18',
    email: 'david.b@example.com',
    phone: '555-0104',
    status: 'Active',
  },
    {
    id: 'std1005',
    name: 'Eve Davis',
    avatarFallback: 'ED',
    grade: '10th Grade',
    enrollmentDate: '2022-08-15',
    email: 'eve.d@example.com',
    phone: '555-0105',
    status: 'Inactive',
  },
];

export function StudentDetailsList() {
  const getStatusBadgeVariant = (status: Student['status']) => {
    switch (status) {
      case 'Active': return 'default';
      case 'Inactive': return 'secondary';
      case 'Graduated': return 'outline';
      default: return 'default';
    }
  };

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <GraduationCap className="h-8 w-8 text-primary" /> Student Details
        </CardTitle>
        <CardDescription>Manage and view student information.</CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[80px]">Avatar</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Grade</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Enrollment Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mockStudents.map((student) => (
              <TableRow key={student.id}>
                <TableCell>
                  <Avatar>
                    {student.avatarUrl && <AvatarImage src={student.avatarUrl} alt={student.name} data-ai-hint="person face" />}
                    <AvatarFallback>{student.avatarFallback}</AvatarFallback>
                  </Avatar>
                </TableCell>
                <TableCell className="font-medium">{student.name}</TableCell>
                <TableCell>{student.grade}</TableCell>
                <TableCell>{student.email}</TableCell>
                <TableCell>{student.phone}</TableCell>
                <TableCell>{student.enrollmentDate}</TableCell>
                <TableCell>
                  <Badge variant={getStatusBadgeVariant(student.status)}>{student.status}</Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
