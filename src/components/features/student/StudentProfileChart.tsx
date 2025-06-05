
"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartTooltipContent } from "@/components/ui/chart" // Using ShadCN's chart tooltip

export interface GradeTrend {
  term: string;
  gpa: number;
}

interface StudentProfileChartProps {
  data: GradeTrend[];
}

export function StudentProfileChart({ data }: StudentProfileChartProps) {
  if (!data || data.length === 0) {
    return <p className="text-muted-foreground">No grade trend data available.</p>;
  }

  return (
    <Card className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="term"
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
          />
          <YAxis 
            tickLine={false}
            axisLine={false}
            tickMargin={8}
            fontSize={12}
            domain={[0, 4]} 
            allowDataOverflow
          />
          <Tooltip
            cursor={{ fill: 'hsl(var(--muted))' }}
            content={<ChartTooltipContent />}
          />
          <Bar dataKey="gpa" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} barSize={30} />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
