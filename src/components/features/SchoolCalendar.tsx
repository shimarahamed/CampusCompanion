"use client"; // Calendar component and date manipulation often need client-side capabilities

import { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { format } from 'date-fns';

interface SchoolEvent {
  id: string;
  date: Date;
  title: string;
  description: string;
  type: 'event' | 'holiday' | 'exam';
}

const mockEvents: SchoolEvent[] = [
  { id: '1', date: new Date(new Date().getFullYear(), new Date().getMonth(), 15), title: 'Mid-Term Exams Start', description: 'Exams for all grades commence.', type: 'exam' },
  { id: '2', date: new Date(new Date().getFullYear(), new Date().getMonth(), 20), title: 'Science Fair', description: 'Annual school science fair in the main hall.', type: 'event' },
  { id: '3', date: new Date(new Date().getFullYear(), new Date().getMonth() + 1, 5), title: 'Spring Break', description: 'School closed for Spring Break.', type: 'holiday' },
  { id: '4', date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate()), title: 'Today\'s Special Assembly', description: 'Special assembly on digital citizenship.', type: 'event' },
  { id: '5', date: new Date(new Date().getFullYear(), new Date().getMonth(), new Date().getDate() + 2), title: 'Parent-Teacher Meeting', description: 'Scheduled PTM for grades 9-12.', type: 'event' },
];

export function SchoolCalendar() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const eventsForSelectedDate = useMemo(() => {
    if (!selectedDate) return [];
    return mockEvents.filter(event => 
      format(event.date, 'yyyy-MM-dd') === format(selectedDate, 'yyyy-MM-dd')
    ).sort((a, b) => a.date.getTime() - b.date.getTime());
  }, [selectedDate]);

  const eventDates = useMemo(() => mockEvents.map(event => event.date), []);

  const getBadgeVariant = (type: SchoolEvent['type']) => {
    switch (type) {
      case 'exam': return 'destructive';
      case 'holiday': return 'secondary';
      case 'event':
      default: return 'default';
    }
  };

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">School Calendar</CardTitle>
        <CardDescription>Stay updated with important school dates and events.</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-6">
        <div>
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={setSelectedDate}
            className="rounded-md border"
            modifiers={{ events: eventDates }}
            modifiersClassNames={{ events: "bg-accent text-accent-foreground rounded-full" }}
          />
        </div>
        <div className="flex flex-col">
          <h3 className="font-headline text-xl mb-3">
            Events for: {selectedDate ? format(selectedDate, 'PPP') : 'No date selected'}
          </h3>
          <ScrollArea className="h-[300px] pr-4">
            {eventsForSelectedDate.length > 0 ? (
              <ul className="space-y-4">
                {eventsForSelectedDate.map((event) => (
                  <li key={event.id} className="p-4 border rounded-lg bg-card shadow-sm">
                    <div className="flex justify-between items-start mb-1">
                      <h4 className="font-semibold text-md">{event.title}</h4>
                      <Badge variant={getBadgeVariant(event.type)}>{event.type}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{event.description}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">No events scheduled for this date.</p>
            )}
          </ScrollArea>
        </div>
      </CardContent>
    </Card>
  );
}
