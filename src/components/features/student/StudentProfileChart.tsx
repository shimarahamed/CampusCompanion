
"use client"

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, XAxis, YAxis, Tooltip } from "recharts"
import { Card } from "@/components/ui/card"
import { ChartContainer, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"

export interface GradeTrend {
  term: string;
  gpa: number;
}

interface StudentProfileChartProps {
  data: GradeTrend[];
}

const chartConfig = {
  gpa: {
    label: "GPA",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig;


export function StudentProfileChart({ data }: StudentProfileChartProps) {
  if (!data || data.length === 0) {
    return <p className="text-muted-foreground">No grade trend data available.</p>;
  }

  return (
    <Card className="h-[300px] w-full">
        <ChartContainer config={chartConfig} className="h-full w-full">
            <BarChart data={data} margin={{ top: 20, right: 20, left: -20, bottom: 5 }}>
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
        </ChartContainer>
    </Card>
  );
}
