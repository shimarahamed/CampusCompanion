import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart2 } from "lucide-react";

export function TeacherEffectiveness() {
  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <BarChart2 className="h-8 w-8 text-primary" /> Teacher Effectiveness
        </CardTitle>
        <CardDescription>
          Analyze teacher performance, classroom engagement, and student feedback.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center text-center py-12 text-muted-foreground">
            <p className="text-lg">This feature is under development.</p>
            <p>Soon you'll see detailed analytics and reports on teacher effectiveness here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
