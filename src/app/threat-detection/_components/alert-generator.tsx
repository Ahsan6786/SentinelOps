"use client";

import { useState } from "react";
import { generateAlert, type AlertOutput } from "@/ai/flows/automated-alert-generation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";
import { Sparkles, Bot, AlertCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export function AlertGenerator() {
  const [alert, setAlert] = useState<AlertOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerateAlert = async () => {
    setIsLoading(true);
    setAlert(null);
    try {
      // Mock data for the AI flow
      const mockSystemMetrics = JSON.stringify({
        cpu_usage: "85%",
        request_volume: "high",
        error_rate: "15%",
      });
      const mockThreatDetectionResults = JSON.stringify({
        status: "Threat Detected",
        type: "SQL Injection Attempt",
      });

      const result = await generateAlert({
        systemMetrics: mockSystemMetrics,
        threatDetectionResults: mockThreatDetectionResults,
      });
      setAlert(result);
      toast({
        title: "AI Alert Generated",
        description: "A new security alert has been successfully generated.",
      });
    } catch (error) {
      console.error("Error generating alert:", error);
      toast({
        variant: "destructive",
        title: "Error",
        description: "Failed to generate security alert.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="glass-card h-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 font-headline">
          <Bot className="h-6 w-6 text-primary" />
          Automated Alert Generation
        </CardTitle>
        <CardDescription>
          Use AI to analyze system anomalies and generate a proactive security alert.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-8 w-1/2" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-8 w-1/3 mt-4" />
            <Skeleton className="h-16 w-full" />
          </div>
        ) : alert ? (
          <div className="space-y-6 animate-in fade-in-50 duration-500">
            <div>
              <h3 className="font-semibold text-lg text-destructive-foreground flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-destructive"/>
                Potential Risk Detected
              </h3>
              <p className="text-muted-foreground mt-1">{alert.alertDescription}</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-primary-foreground">Suggested Actions</h3>
              <p className="text-muted-foreground mt-1 whitespace-pre-line">{alert.suggestedActions}</p>
            </div>
          </div>
        ) : (
            <div className="text-center py-8">
                <p className="text-muted-foreground">Click the button to analyze current data and generate an alert.</p>
            </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerateAlert} disabled={isLoading}>
          <Sparkles className="mr-2 h-4 w-4" />
          {isLoading ? "Analyzing..." : "Analyze & Generate Alert"}
        </Button>
      </CardFooter>
    </Card>
  );
}
