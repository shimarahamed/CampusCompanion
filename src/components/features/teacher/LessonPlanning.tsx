"use client";

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, BookMarked, File, Link as LinkIcon, Users } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

interface Resource {
    type: 'file' | 'link';
    name: string;
}

interface LessonPlan {
    id: string;
    title: string;
    course: string;
    standards: string[];
    resources: Resource[];
    collaborators: string[];
}

const initialMockLessonPlans: LessonPlan[] = [
    {
        id: 'lp1',
        title: 'Week 1: Introduction to Ancient Rome',
        course: 'History 101',
        standards: ['HSS.WH.10.1', 'HSS.WH.10.2'],
        resources: [
            { type: 'file', name: 'Syllabus.pdf' },
            { type: 'link', name: 'Khan Academy: Roman Empire' },
        ],
        collaborators: ['Mr. Smith'],
    },
    {
        id: 'lp2',
        title: 'Unit 5: Quadratic Equations',
        course: 'Mathematics 202',
        standards: ['MATH.CONTENT.HSA.REI.B.4'],
        resources: [
             { type: 'file', name: 'Worksheet_5.1.docx' },
        ],
        collaborators: [],
    }
];

export function LessonPlanning() {
  const [lessonPlans, setLessonPlans] = useState(initialMockLessonPlans);
  const [isCreateDialogOpen, setCreateDialogOpen] = useState(false);
  
  // Form state
  const [title, setTitle] = useState('');
  const [course, setCourse] = useState('');
  const [standards, setStandards] = useState('');

  const handleCreateLessonPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !course.trim()) return;

    const newPlan: LessonPlan = {
      id: `lp${Date.now()}`,
      title,
      course,
      standards: standards.split(',').map(s => s.trim()).filter(Boolean),
      resources: [], // Simplified for this example
      collaborators: [], // New plans start with no collaborators
    };

    setLessonPlans(prev => [...prev, newPlan]);
    
    // Reset form and close dialog
    setTitle('');
    setCourse('');
    setStandards('');
    setCreateDialogOpen(false);
  };

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <BookMarked className="h-8 w-8 text-primary" /> Lesson Planning & Curriculum Mapping
        </CardTitle>
        <CardDescription>
          Collaboratively plan lessons, map them to curriculum standards, and track progress.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-end mb-4">
          <Dialog open={isCreateDialogOpen} onOpenChange={setCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                  <PlusCircle className="mr-2 h-4 w-4" /> Create New Lesson Plan
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Lesson Plan</DialogTitle>
                <DialogDescription>
                  Fill in the details below to create a new lesson plan for one of your courses.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleCreateLessonPlan}>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="title" className="text-right">Title</Label>
                    <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} className="col-span-3" placeholder="e.g., Week 1: Introduction" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="course" className="text-right">Course</Label>
                    <Input id="course" value={course} onChange={(e) => setCourse(e.target.value)} className="col-span-3" placeholder="e.g., History 101" required />
                  </div>
                   <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="standards" className="text-right">Standards</Label>
                    <Textarea id="standards" value={standards} onChange={(e) => setStandards(e.target.value)} className="col-span-3" placeholder="Comma-separated, e.g., HSS.WH.10.1" />
                  </div>
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                     <Button type="button" variant="outline">Cancel</Button>
                  </DialogClose>
                  <Button type="submit">Create Plan</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        <Accordion type="single" collapsible className="w-full">
            {lessonPlans.length > 0 ? lessonPlans.map(plan => (
                 <AccordionItem value={plan.id} key={plan.id}>
                    <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                        <div className="flex flex-col text-left">
                           <span>{plan.title}</span>
                           <span className="text-sm font-normal text-muted-foreground">{plan.course}</span>
                        </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-4 pt-2">
                        <div>
                            <h4 className="font-semibold mb-2">Curriculum Standards Covered:</h4>
                            <div className="flex flex-wrap gap-2">
                                {plan.standards.map(std => <Badge key={std} variant="secondary">{std}</Badge>)}
                            </div>
                        </div>
                        {plan.resources.length > 0 && <div>
                            <h4 className="font-semibold mb-2">Attached Resources:</h4>
                            <ul className="list-disc pl-5 text-muted-foreground">
                                {plan.resources.map(res => (
                                    <li key={res.name} className="flex items-center">
                                        {res.type === 'file' ? <File className="h-4 w-4 mr-2" /> : <LinkIcon className="h-4 w-4 mr-2" />}
                                        {res.name}
                                    </li>
                                ))}
                            </ul>
                        </div>}
                        {plan.collaborators.length > 0 && (
                            <div>
                                <h4 className="font-semibold mb-2 flex items-center"><Users className="h-4 w-4 mr-2"/>Collaborators:</h4>
                                 <div className="flex flex-wrap gap-2">
                                    {plan.collaborators.map(c => <Badge key={c} variant="outline">{c}</Badge>)}
                                </div>
                            </div>
                        )}
                    </AccordionContent>
                </AccordionItem>
            )) : (
              <p className="text-center text-muted-foreground py-8">No lesson plans have been created yet.</p>
            )}
        </Accordion>
      </CardContent>
    </Card>
  );
}
