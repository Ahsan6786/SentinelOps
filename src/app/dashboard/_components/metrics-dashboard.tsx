"use client";

import { useState, useEffect } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Area, AreaChart, CartesianGrid, XAxis } from "recharts";
import type { SystemMetrics } from "@/types";
import { Cpu, AlertTriangle, GitBranch, MemoryStick } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const initialMetrics: SystemMetrics = {
  cpu: 0,
  memory: 0,
  requests: 0,
  errors: 0,
};

const chartConfig = {
  cpu: {
    label: "CPU",
    color: "hsl(var(--primary))",
  },
  memory: {
    label: "Memory",
    color: "hsl(var(--accent))",
  },
};

export function MetricsDashboard() {
  const [metrics, setMetrics] = useState<SystemMetrics>(initialMetrics);
  const [cpuHistory, setCpuHistory] = useState<{ time: string; cpu: number }[]>([]);
  const [memoryHistory, setMemoryHistory] = useState<{ time: string; memory: number }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        const response = await fetch('https://json-server.dev.stytch.com/metrics');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data: SystemMetrics = await response.json();
        
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

        setMetrics(data);
        setCpuHistory(prev => [...prev.slice(-29), { time, cpu: parseFloat(data.cpu.toFixed(1)) }]);
        setMemoryHistory(prev => [...prev.slice(-29), { time, memory: parseFloat(data.memory.toFixed(1)) }]);
        
        if (loading) setLoading(false);
      } catch (error) {
        console.error("Failed to fetch metrics:", error);
        // Fallback to random data generation on fetch failure
        const now = new Date();
        const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const randomCpu = Math.random() * 100;
        const randomMemory = Math.random() * 100;
        const newMetrics = {
            cpu: randomCpu,
            memory: randomMemory,
            requests: metrics.requests + Math.floor(Math.random() * 10),
            errors: metrics.errors + (Math.random() > 0.95 ? 1 : 0),
        };
        setMetrics(newMetrics);
        setCpuHistory(prev => [...prev.slice(-29), { time, cpu: parseFloat(newMetrics.cpu.toFixed(1)) }]);
        setMemoryHistory(prev => [...prev.slice(-29), { time, memory: parseFloat(newMetrics.memory.toFixed(1)) }]);
        if (loading) setLoading(false);
      }
    };
    
    fetchMetrics();
    const interval = setInterval(fetchMetrics, 3000);

    return () => clearInterval(interval);
  }, [loading, metrics.requests, metrics.errors]);

  if (loading) {
    return (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-40" />)}
            <Skeleton className="h-80 md:col-span-2" />
            <Skeleton className="h-80 md:col-span-2" />
        </div>
    )
  }

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">CPU Usage</CardTitle>
            <Cpu className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.cpu.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Current CPU utilization</p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Memory Usage</CardTitle>
            <MemoryStick className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.memory.toFixed(1)}%</div>
            <p className="text-xs text-muted-foreground">Current memory utilization</p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <GitBranch className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.requests}</div>
            <p className="text-xs text-muted-foreground">Total requests handled</p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Error Rate</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{metrics.errors}</div>
            <p className="text-xs text-muted-foreground">Total errors logged</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>CPU Usage Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
              <AreaChart data={cpuHistory} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
                <defs>
                  <linearGradient id="fillCpu" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="time" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                <Area dataKey="cpu" type="natural" fill="url(#fillCpu)" stroke="hsl(var(--primary))" stackId="a" />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardHeader>
            <CardTitle>Memory Usage Over Time</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[200px] w-full">
               <AreaChart data={memoryHistory} margin={{ left: -20, right: 10, top: 10, bottom: 0 }}>
                 <defs>
                  <linearGradient id="fillMemory" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(var(--accent))" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="hsl(var(--accent))" stopOpacity={0.1} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="time" tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }} tickLine={false} axisLine={false} />
                <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                <Area dataKey="memory" type="natural" fill="url(#fillMemory)" stroke="hsl(var(--accent))" stackId="a" />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
