
"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { Edit3, BookOpen, Users, Activity, Target, Award, MessageSquare, FileText, ArrowRight } from 'lucide-react';
import { StudentProfileChart, type GradeTrend } from "./StudentProfileChart"; // We'll create this chart component
import Link from "next/link";

export interface StudentAcademicRecord {
  courseId: string;
  courseName: string;
  term: string;
  grade: string;
  credits: number;
  instructor: string;
}

export interface StudentCoCurricularActivity {
  id: string;
  name:string;
  role: string;
  duration: string;
}

export interface StudentBehavioralNote {
  id: string;
  date: string;
  note: string;
  reportedBy: string;
}

export interface StudentGoal {
    id: string;
    description: string;
    status: 'In Progress' | 'Achieved' | 'Pending';
    targetDate?: string;
}

export interface StudentProfileData {
  studentId: string;
  name: string;
  avatarUrl?: string;
  avatarFallback: string;
  gradeLevel: string;
  major: string;
  email: string;
  overallGPA: number;
  attendancePercentage: number;
  academicRecords: StudentAcademicRecord[];
  coCurricularActivities: StudentCoCurricularActivity[];
  behavioralNotes: StudentBehavioralNote[];
  goals: StudentGoal[];
  gradeTrends: GradeTrend[];
}

// Mock Data
const mockStudentProfile: StudentProfileData = {
  studentId: 'S10234',
  name: 'Jane Doe',
  avatarFallback: 'JD',
  avatarUrl: 'https://placehold.co/100x100.png',
  gradeLevel: '11th Grade',
  major: 'Science Stream',
  email: 'jane.doe@example.com',
  overallGPA: 3.8,
  attendancePercentage: 95,
  academicRecords: [
    { courseId: 'PHY101', courseName: 'Physics I', term: 'Fall 2023', grade: 'A', credits: 3, instructor: 'Dr. Proton' },
    { courseId: 'CHEM101', courseName: 'Chemistry I', term: 'Fall 2023', grade: 'A-', credits: 3, instructor: 'Dr. Molecule' },
    { courseId: 'BIO101', courseName: 'Biology I', term: 'Spring 2024', grade: 'B+', credits: 3, instructor: 'Dr. Cell' },
    { courseId: 'MATH202', courseName: 'Calculus II', term: 'Spring 2024', grade: 'A', credits: 4, instructor: 'Dr. Integral' },
  ],
  coCurricularActivities: [
    { id: 'cca1', name: 'Debate Club', role: 'President', duration: '2023-Present' },
    { id: 'cca2', name: 'Science Olympiad Team', role: 'Member', duration: '2024' },
    { id: 'cca3', name: 'School Band', role: 'Flutist', duration: '2022-Present' },
  ],
  behavioralNotes: [
    { id: 'bn1', date: '2024-03-15', note: 'Showed excellent leadership during group project.', reportedBy: 'Ms. Periwinkle' },
    { id: 'bn2', date: '2024-01-20', note: 'Consistently participates in class discussions.', reportedBy: 'Mr. Plume' },
  ],
  goals: [
      {id: 'g1', description: 'Achieve an A in Physics II.', status: 'In Progress', targetDate: '2024-12-15'},
      {id: 'g2', description: 'Lead the Debate club to regional finals.', status: 'Pending', targetDate: '2025-03-01'},
      {id: 'g3', description: 'Complete summer internship application.', status: 'Achieved'},
  ],
  gradeTrends: [
    { term: 'Fall 2022', gpa: 3.5 },
    { term: 'Spring 2023', gpa: 3.6 },
    { term: 'Fall 2023', gpa: 3.75 },
    { term: 'Spring 2024', gpa: 3.8 },
  ]
};


export function StudentProfile() {
  const student = mockStudentProfile;

  return (
    <div className="space-y-8">
      <Card className="shadow-xl">
        <CardHeader className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
          <Avatar className="h-24 w-24 border-2 border-primary">
            {student.avatarUrl && <AvatarImage src={student.avatarUrl} alt={student.name} data-ai-hint="student portrait" />}
            <AvatarFallback className="text-3xl">{student.avatarFallback}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <CardTitle className="font-headline text-3xl md:text-4xl">{student.name}</CardTitle>
            <CardDescription className="text-lg text-muted-foreground">
              {student.studentId} | {student.gradeLevel} - {student.major}
            </CardDescription>
            <div className="mt-2 flex flex-wrap gap-2">
                <Badge variant="secondary">GPA: {student.overallGPA.toFixed(2)}</Badge>
                <Badge variant="secondary">Attendance: {student.attendancePercentage}%</Badge>
            </div>
          </div>
          <Button variant="outline" size="sm">
            <Edit3 className="mr-2 h-4 w-4" /> Edit Profile
          </Button>
        </CardHeader>
      </Card>

      <Tabs defaultValue="academics" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="academics"><BookOpen className="mr-2 h-4 w-4" />Academics</TabsTrigger>
          <TabsTrigger value="co-curricular"><Award className="mr-2 h-4 w-4" />Co-curricular</TabsTrigger>
          <TabsTrigger value="behavioral"><MessageSquare className="mr-2 h-4 w-4" />Behavioral</TabsTrigger>
          <TabsTrigger value="goals"><Target className="mr-2 h-4 w-4" />Goals</TabsTrigger>
          <TabsTrigger value="portfolio"><FileText className="mr-2 h-4 w-4" />Portfolio</TabsTrigger>
        </TabsList>

        <TabsContent value="academics">
          <Card>
            <CardHeader>
              <CardTitle>Academic Performance</CardTitle>
              <CardDescription>Overview of courses, grades, and academic progress.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-2">Overall Progress</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Card>
                        <CardHeader><CardTitle className="text-base">Overall GPA</CardTitle></CardHeader>
                        <CardContent><p className="text-3xl font-bold text-primary">{student.overallGPA.toFixed(2)}</p></CardContent>
                    </Card>
                    <Card>
                        <CardHeader><CardTitle className="text-base">Attendance</CardTitle></CardHeader>
                        <CardContent>
                            <div className="flex items-center justify-between mb-1">
                                <p className="text-3xl font-bold text-primary">{student.attendancePercentage}%</p>
                                <Activity className="h-8 w-8 text-muted-foreground" />
                            </div>
                            <Progress value={student.attendancePercentage} className="h-2" />
                        </CardContent>
                    </Card>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-2">Grade Trends</h3>
                <StudentProfileChart data={student.gradeTrends} />
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                    <h3 className="text-lg font-semibold">Course History</h3>
                    <Button variant="link" asChild>
                        <Link href="/student/my-courses">View All Enrolled Courses <ArrowRight className="ml-2 h-4 w-4"/></Link>
                    </Button>
                </div>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Course</TableHead>
                      <TableHead>Term</TableHead>
                      <TableHead>Instructor</TableHead>
                      <TableHead className="text-right">Grade</TableHead>
                      <TableHead className="text-right">Credits</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {student.academicRecords.map((record) => (
                      <TableRow key={record.courseId}>
                        <TableCell className="font-medium">{record.courseName}</TableCell>
                        <TableCell>{record.term}</TableCell>
                        <TableCell>{record.instructor}</TableCell>
                        <TableCell className="text-right">{record.grade}</TableCell>
                        <TableCell className="text-right">{record.credits}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="co-curricular">
          <Card>
            <CardHeader>
              <CardTitle>Co-curricular Activities</CardTitle>
              <CardDescription>Participation in clubs, sports, and other activities.</CardDescription>
            </CardHeader>
            <CardContent>
              {student.coCurricularActivities.length > 0 ? (
                <ul className="space-y-4">
                  {student.coCurricularActivities.map((activity) => (
                    <li key={activity.id} className="p-4 border rounded-lg bg-muted/50">
                      <h4 className="font-semibold">{activity.name}</h4>
                      <p className="text-sm text-muted-foreground">Role: {activity.role}</p>
                      <p className="text-sm text-muted-foreground">Duration: {activity.duration}</p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No co-curricular activities recorded.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="behavioral">
          <Card>
            <CardHeader>
              <CardTitle>Behavioral Notes</CardTitle>
              <CardDescription>Observations and feedback from faculty.</CardDescription>
            </CardHeader>
            <CardContent>
              {student.behavioralNotes.length > 0 ? (
                <ul className="space-y-4">
                  {student.behavioralNotes.map((note) => (
                    <li key={note.id} className="p-4 border rounded-lg bg-muted/50">
                      <p className="text-sm mb-1">{note.note}</p>
                      <p className="text-xs text-muted-foreground">
                        Reported by {note.reportedBy} on {note.date}
                      </p>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-muted-foreground">No behavioral notes recorded.</p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="goals">
            <Card>
                <CardHeader>
                    <CardTitle>Goals & Aspirations</CardTitle>
                    <CardDescription>Track personal and academic goals.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div>
                        <h3 className="text-lg font-semibold mb-2">My Goals</h3>
                        {student.goals.length > 0 ? (
                            <ul className="space-y-4">
                            {student.goals.map((goal) => (
                                <li key={goal.id} className="p-4 border rounded-lg bg-muted/50">
                                    <div className="flex justify-between items-start">
                                        <p className="font-medium">{goal.description}</p>
                                        <Badge variant={goal.status === 'Achieved' ? 'default' : goal.status === 'In Progress' ? 'secondary' : 'outline'}>
                                            {goal.status}
                                        </Badge>
                                    </div>
                                    {goal.targetDate && <p className="text-xs text-muted-foreground mt-1">Target: {goal.targetDate}</p>}
                                </li>
                            ))}
                            </ul>
                        ) : (
                             <p className="text-muted-foreground">No goals set yet. Start planning your future!</p>
                        )}
                    </div>
                    <div className="mt-4">
                         <Button><Edit3 className="mr-2 h-4 w-4" /> Add/Edit Goals</Button>
                    </div>
                </CardContent>
            </Card>
        </TabsContent>

        <TabsContent value="portfolio">
            <Card>
                <CardHeader>
                    <CardTitle>Student Portfolio</CardTitle>
                    <CardDescription>Showcase achievements, projects, and skills.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                        This section is under development. Soon, you'll be able to build and share a portfolio of your best work, achievements, and skills.
                    </p>
                    <Button variant="outline" disabled>Upload Project (Coming Soon)</Button>
                </CardContent>
            </Card>
        </TabsContent>

      </Tabs>
    </div>
  );
}
