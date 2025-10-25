"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, ShieldAlert, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ThreatStatus as ThreatStatusType } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";

const safeStatus: ThreatStatusType = {
  status: "Safe",
  last_scan: new Date().toISOString(),
  details: "No threats detected in the last scan.",
};

const threatStatus: ThreatStatusType = {
  status: "Threat Detected",
  last_scan: new Date().toISOString(),
  details: "Potential SQL injection attempt blocked.",
};

export function ThreatStatus() {
  const [status, setStatus] = useState<ThreatStatusType | null>(null);

  useEffect(() => {
    // Mock API endpoint: https://backend.sentinelops.com/threat
    const fetchStatus = () => {
      const isThreat = Math.random() > 0.8;
      setStatus(isThreat ? { ...threatStatus, last_scan: new Date().toISOString() } : { ...safeStatus, last_scan: new Date().toISOString() });
    };
    
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!status) {
    return (
        <Card className="glass-card h-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <Shield className="h-6 w-6 text-primary" />
                    System Status
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center pt-8">
                <Skeleton className="h-16 w-16 rounded-full" />
                <Skeleton className="h-8 w-32 mt-4" />
                <Skeleton className="h-4 w-48 mt-2" />
            </CardContent>
        </Card>
    )
  }

  const isThreat = status.status === "Threat Detected";

  return (
    <Card className="glass-card h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Shield className="h-6 w-6 text-primary" />
          System Status
        </CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center text-center pt-8">
        <div className={cn(
          "flex items-center justify-center h-24 w-24 rounded-full mb-4",
          isThreat ? "bg-destructive/20" : "bg-green-500/20"
        )}>
          {isThreat ? (
            <ShieldAlert className="h-12 w-12 text-destructive" />
          ) : (
            <ShieldCheck className="h-12 w-12 text-green-500" />
          )}
        </div>
        <h2
          className={cn(
            "text-3xl font-bold",
            isThreat ? "text-destructive" : "text-green-500"
          )}
        >
          {status.status}
        </h2>
        <p className="text-muted-foreground mt-2">{status.details}</p>
        <p className="text-xs text-muted-foreground mt-4">
          Last scan: {new Date(status.last_scan).toLocaleString()}
        </p>
      </CardContent>
    </Card>
  );
}
