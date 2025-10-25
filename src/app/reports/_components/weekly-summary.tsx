"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";

const chartData = [
  { day: "Mon", threats: Math.floor(Math.random() * 5) },
  { day: "Tue", threats: Math.floor(Math.random() * 5) },
  { day: "Wed", threats: Math.floor(Math.random() * 5) },
  { day: "Thu", threats: Math.floor(Math.random() * 5) },
  { day: "Fri", threats: Math.floor(Math.random() * 5) },
  { day: "Sat", threats: Math.floor(Math.random() * 5) },
  { day: "Sun", threats: Math.floor(Math.random() * 5) },
];

const chartConfig = {
  threats: {
    label: "Threats",
    color: "hsl(var(--destructive))",
  },
};

export function WeeklySummary() {
  return (
    <Card className="glass-card">
      <CardHeader>
        <CardTitle className="font-headline">Weekly Threat Summary</CardTitle>
        <CardDescription>Threats detected over the last 7 days.</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64 w-full">
          <BarChart accessibilityLayer data={chartData} margin={{ top: 20 }}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="day"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tick={{ fill: "hsl(var(--muted-foreground))" }}
            />
            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
            <Bar dataKey="threats" fill="hsl(var(--primary))" radius={8} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
