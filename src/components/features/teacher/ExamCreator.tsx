import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileQuestion, PlusCircle } from "lucide-react";

export function ExamCreator() {
  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <FileQuestion className="h-8 w-8 text-primary" /> Exam & Quiz Creator
        </CardTitle>
        <CardDescription>
          Design, schedule, and manage exams and quizzes for your classes.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="text-center border-2 border-dashed border-muted rounded-lg p-12">
            <h3 className="text-lg font-semibold text-muted-foreground">No Exams Created Yet</h3>
            <p className="text-sm text-muted-foreground mt-1 mb-4">Click below to start designing your first exam or quiz.</p>
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" /> Create New Exam
            </Button>
        </div>
        
        {/* This section can be used to list existing exams once created */}
        <div className="mt-8">
            <h3 className="text-xl font-headline mb-4">Existing Exams</h3>
            <div className="flex flex-col items-center justify-center text-center py-8 text-muted-foreground">
                <p>Your created exams will be listed here.</p>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
