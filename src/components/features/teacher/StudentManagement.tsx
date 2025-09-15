"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Users, UserPlus, Trash2, Bot } from "lucide-react";

// Mock Data
const mockStudents = [
  { id: 'std1', name: 'Alice Johnson', grade: '10th', overallProgress: 85, avatarFallback: 'AJ' },
  { id: 'std2', name: 'Bob Smith', grade: '10th', overallProgress: 72, avatarFallback: 'BS' },
  { id: 'std3', name: 'Charlie Brown', grade: '10th', overallProgress: 91, avatarFallback: 'CB' },
];

const mockGroups = [
  { 
    id: 'grp1', 
    name: 'Project Alpha', 
    members: [mockStudents[0], mockStudents[1]]
  },
  { 
    id: 'grp2', 
    name: 'Lab Group Beta', 
    members: [mockStudents[2]]
  },
];

export function StudentManagement() {
  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <Users className="h-8 w-8 text-primary" /> Manage Students & Groups
        </CardTitle>
        <CardDescription>
          View your students, monitor their progress, and organize them into groups.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="students">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="students">All Students</TabsTrigger>
            <TabsTrigger value="groups">Student Groups</TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="mt-4">
            <div className="flex justify-end mb-4">
              <Button><UserPlus className="mr-2 h-4 w-4" /> Add Student</Button>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Grade</TableHead>
                  <TableHead>Overall Progress</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockStudents.map(student => (
                  <TableRow key={student.id}>
                    <TableCell className="flex items-center gap-2">
                       <Avatar className="h-8 w-8">
                         <AvatarFallback>{student.avatarFallback}</AvatarFallback>
                       </Avatar>
                       <span className="font-medium">{student.name}</span>
                    </TableCell>
                    <TableCell>{student.grade}</TableCell>
                    <TableCell>{student.overallProgress}%</TableCell>
                    <TableCell>
                      <Button variant="outline" size="sm">View Analytics</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TabsContent>

          <TabsContent value="groups" className="mt-4">
            <div className="flex justify-end gap-2 mb-4">
                <Button variant="outline">
                    <Bot className="mr-2 h-4 w-4" /> Auto-generate Groups
                </Button>
                <Button><Users className="mr-2 h-4 w-4" /> Create New Group</Button>
            </div>
            <div className="space-y-4">
                {mockGroups.map(group => (
                    <Card key={group.id}>
                        <CardHeader className="flex flex-row items-center justify-between">
                            <CardTitle className="text-lg">{group.name}</CardTitle>
                            <div className="flex items-center gap-2">
                                <Button variant="ghost" size="icon"><UserPlus className="h-4 w-4"/></Button>
                                <Button variant="ghost" size="icon" className="text-destructive"><Trash2 className="h-4 w-4"/></Button>
                            </div>
                        </CardHeader>
                        <CardContent>
                           <p className="text-sm font-medium mb-2">Members:</p>
                           <div className="flex flex-wrap gap-2">
                            {group.members.map(member => (
                                <Badge key={member.id} variant="secondary">{member.name}</Badge>
                            ))}
                           </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
