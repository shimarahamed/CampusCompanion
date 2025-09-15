import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Edit2 } from "lucide-react";

export function AssignmentManagement() {
  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <Edit2 className="h-8 w-8 text-primary" /> Assignment Management
        </CardTitle>
        <CardDescription>
          Create, distribute, and grade assignments with AI-powered tools and plagiarism checks.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center text-center py-12 text-muted-foreground">
            <p className="text-lg">This feature is under development.</p>
            <p>Soon you'll manage all your class assignments from this portal.</p>
        </div>
      </CardContent>
    </Card>
  );
}
