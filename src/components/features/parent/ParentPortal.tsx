import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users } from "lucide-react";

export function ParentPortal() {
  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <Users className="h-8 w-8 text-primary" /> Parent Portal
        </CardTitle>
        <CardDescription>
          Stay updated with your child's academic progress, attendance, and school announcements.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center text-center py-12 text-muted-foreground">
            <p className="text-lg">This feature is under development.</p>
            <p>Soon you'll have access to real-time updates and communication tools here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
