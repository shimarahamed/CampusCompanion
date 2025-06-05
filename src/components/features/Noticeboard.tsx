import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from 'date-fns';
import { Megaphone, ArrowRight } from "lucide-react";

interface Notice {
  id: string;
  title: string;
  content: string;
  date: Date;
  category: 'General' | 'Academic' | 'Event' | 'Urgent';
}

const mockNotices: Notice[] = [
  {
    id: '1',
    title: 'School Reopening Update',
    content: 'The school will reopen on August 15th with updated safety guidelines. Please check your email for details.',
    date: new Date(2024, 7, 1),
    category: 'General',
  },
  {
    id: '2',
    title: 'Annual Sports Day Postponed',
    content: 'Due to inclement weather, the Annual Sports Day has been postponed. New dates will be announced soon.',
    date: new Date(2024, 6, 28),
    category: 'Event',
  },
  {
    id: '3',
    title: 'Library Books Due',
    content: 'All library books issued before June 1st are due by July 15th. Late fees will apply.',
    date: new Date(2024, 6, 10),
    category: 'Academic',
  },
  {
    id: '4',
    title: 'Urgent: Water Pipe Maintenance',
    content: 'There will be a temporary water shutdown on July 5th from 10 AM to 2 PM for essential maintenance.',
    date: new Date(2024, 7, 3),
    category: 'Urgent',
  },
];

export function Noticeboard() {
  const getCategoryBadgeVariant = (category: Notice['category']) => {
    switch (category) {
      case 'Urgent': return 'destructive';
      case 'Academic': return 'default';
      case 'Event': return 'secondary';
      default: return 'outline';
    }
  };
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-3xl md:text-4xl font-bold">Noticeboard</h1>
        <p className="text-muted-foreground mt-2">Stay informed with the latest school announcements and updates.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {mockNotices.sort((a,b) => b.date.getTime() - a.date.getTime()).map((notice) => (
          <Card key={notice.id} className="flex flex-col_ hover:shadow-xl transition-shadow duration-300">
            <CardHeader>
              <div className="flex justify-between items-start mb-2">
                <CardTitle className="font-headline text-xl">{notice.title}</CardTitle>
                <Badge variant={getCategoryBadgeVariant(notice.category)}>{notice.category}</Badge>
              </div>
              <p className="text-xs text-muted-foreground">{format(notice.date, 'PPP')}</p>
            </CardHeader>
            <CardContent className="flex-grow">
              <CardDescription>{notice.content.substring(0, 150)}{notice.content.length > 150 ? "..." : ""}</CardDescription>
            </CardContent>
            <CardFooter>
              <Button variant="link" className="p-0 h-auto text-primary">
                Read More <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
