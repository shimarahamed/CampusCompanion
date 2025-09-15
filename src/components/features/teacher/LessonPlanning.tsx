import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BookMarked } from "lucide-react";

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
        <div className="flex flex-col items-center justify-center text-center py-12 text-muted-foreground">
            <p className="text-lg">This feature is under development.</p>
            <p>Soon you'll be able to create and manage all your lesson plans here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
