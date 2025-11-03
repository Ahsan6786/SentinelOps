"use client";

import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, ShieldAlert, ShieldCheck, WifiOff } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ThreatStatus as ThreatStatusType } from "@/types";
import { Skeleton } from "@/components/ui/skeleton";
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogAction, AlertDialogFooter } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

export function ThreatStatus() {
  const [status, setStatus] = useState<ThreatStatusType | null>(null);
  const [isThreat, setIsThreat] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStatus = async () => {
        try {
            const response = await fetch('https://sentinelops-backend-3.onrender.com/threat');
            if (!response.ok) {
                setError('Failed to fetch system status. The backend service may be temporarily unavailable.');
                console.error('Network response was not ok');
                return;
            }
            const newStatus: ThreatStatusType = await response.json();
            
            const threatDetected = newStatus.status === "Threat Detected";
            if (threatDetected && !isThreat) {
                setShowAlert(true);
            }
            setStatus(newStatus);
            setIsThreat(threatDetected);
            setError(null); // Clear error on successful fetch
        } catch (error) {
            setError('Failed to fetch system status. Please check your network connection.');
            console.error("Failed to fetch threat status:", error);
        }
    };
    
    fetchStatus();
    const interval = setInterval(fetchStatus, 5000);

    return () => clearInterval(interval);
  }, [isThreat]);
  
  if (error && !status) {
    return (
        <Card className="glass-card h-full border-destructive">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 font-headline">
                    <Shield className="h-6 w-6 text-primary" />
                    System Status
                </CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center text-center pt-8">
                <WifiOff className="h-12 w-12 text-destructive" />
                <h2 className="text-xl font-bold text-destructive mt-4">Connection Error</h2>
                <p className="text-muted-foreground mt-2 text-sm">{error}</p>
            </CardContent>
        </Card>
    )
  }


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

  return (
    <>
        <Card className={cn(
            "glass-card h-full transition-all",
            isThreat && "border-destructive animate-pulse"
        )}>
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
                {isThreat ? '⚠️ THREAT DETECTED' : 'SAFE ✅'}
                </h2>
                <p className="text-muted-foreground mt-2">{status.details}</p>
                <p className="text-xs text-muted-foreground mt-4">
                Last scan: {new Date(status.last_scan).toLocaleString()}
                </p>
                 {error && <p className="text-xs text-destructive mt-4">{error}</p>}
            </CardContent>
        </Card>

        <AlertDialog open={showAlert} onOpenChange={setShowAlert}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Possible Anomaly Detected in System</AlertDialogTitle>
                    <AlertDialogDescription>
                        Our systems have detected a potential threat. Please review the details and take appropriate action.
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogAction asChild>
                        <Button onClick={() => setShowAlert(false)}>Acknowledge</Button>
                    </AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    </>
  );
}
