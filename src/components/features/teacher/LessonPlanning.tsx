"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, BookMarked, File, Link as LinkIcon, Users } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

const mockLessonPlans = [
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
]

export function LessonPlanning() {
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
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" /> Create New Lesson Plan
            </Button>
        </div>
        <Accordion type="single" collapsible className="w-full">
            {mockLessonPlans.map(plan => (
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
                        <div>
                            <h4 className="font-semibold mb-2">Attached Resources:</h4>
                            <ul className="list-disc pl-5 text-muted-foreground">
                                {plan.resources.map(res => (
                                    <li key={res.name} className="flex items-center">
                                        {res.type === 'file' ? <File className="h-4 w-4 mr-2" /> : <LinkIcon className="h-4 w-4 mr-2" />}
                                        {res.name}
                                    </li>
                                ))}
                            </ul>
                        </div>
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
            ))}
        </Accordion>
      </CardContent>
    </Card>
  );
}
