import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

export function AdmissionsManagement() {
  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl flex items-center gap-2">
          <FileText className="h-8 w-8 text-primary" /> Admissions Management
        </CardTitle>
        <CardDescription>
          Streamline the entire admission process from online applications to merit list generation.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center justify-center text-center py-12 text-muted-foreground">
            <p className="text-lg">This feature is under development.</p>
            <p>Soon you'll be able to manage applications, document uploads, and seat allocation here.</p>
        </div>
      </CardContent>
    </Card>
  );
}
