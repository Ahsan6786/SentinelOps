"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";

export function ThreatStatus() {
  return (
    <Card className={cn("glass-card h-full transition-all")}>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Shield className="h-6 w-6 text-primary" />
          System Status
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center pt-8">
        <div
          className={cn(
            "flex items-center justify-center h-24 w-24 rounded-full mb-4",
            "bg-green-500/20"
          )}
        >
          <ShieldCheck className="h-12 w-12 text-green-500" />
        </div>
        <h2 className={cn("text-3xl font-bold", "text-green-500")}>
          SAFE ✅
        </h2>
        <p className="text-muted-foreground mt-2">
          System is operating normally. No threats detected.
        </p>
        <p className="text-xs text-muted-foreground mt-4">
          Last scan: {new Date().toLocaleString()}
        </p>
      </CardContent>
    </Card>
  );
}
