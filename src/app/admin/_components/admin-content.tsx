"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const alerts = [
    { id: 1, severity: "High", description: "SQL Injection attempt detected from IP 192.168.1.100", time: "2 min ago" },
    { id: 2, severity: "Medium", description: "Unusual login activity for user 'admin'", time: "15 min ago" },
    { id: 3, severity: "Low", description: "High error rate on /api/v1/users endpoint", time: "1 hour ago" },
    { id: 4, severity: "High", description: "DDoS attack detected on primary gateway", time: "3 hours ago" },
];

export function AdminContent() {
    return (
        <div className="grid gap-8">
            <Card className="glass-card">
                <CardHeader>
                    <CardTitle className="font-headline">System Settings</CardTitle>
                    <CardDescription>Manage global system configurations and notification preferences.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="flex items-center justify-between rounded-lg border p-4 border-border/50">
                        <div>
                            <Label htmlFor="email-alerts" className="font-semibold">Enable Email Alerts</Label>
                            <p className="text-sm text-muted-foreground">Receive email notifications for high-severity alerts.</p>
                        </div>
                        <Switch id="email-alerts" defaultChecked />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4 border-border/50">
                        <div>
                            <Label htmlFor="slack-integration" className="font-semibold">Slack Integration</Label>
                            <p className="text-sm text-muted-foreground">Send alerts to the #security channel in Slack.</p>
                        </div>
                        <Switch id="slack-integration" />
                    </div>
                    <div className="flex items-center justify-between rounded-lg border p-4 border-border/50">
                        <div>
                            <Label htmlFor="auto-remediation" className="font-semibold">Automatic Remediation</Label>
                            <p className="text-sm text-muted-foreground">Allow AI to automatically block detected threats (Beta).</p>
                        </div>
                        <Switch id="auto-remediation" />
                    </div>
                </CardContent>
            </Card>

            <Card className="glass-card">
                <CardHeader>
                    <CardTitle className="font-headline">Alert History</CardTitle>
                    <CardDescription>A log of recent system and security alerts.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Severity</TableHead>
                                <TableHead>Description</TableHead>
                                <TableHead className="text-right">Time</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {alerts.map((alert) => (
                                <TableRow key={alert.id}>
                                    <TableCell>
                                        <Badge variant={alert.severity === 'High' ? 'destructive' : alert.severity === 'Medium' ? 'secondary' : 'default'}
                                            className={alert.severity === 'Medium' ? 'bg-amber-500 text-white' : ''}
                                        >
                                            {alert.severity}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{alert.description}</TableCell>
                                    <TableCell className="text-right text-muted-foreground">{alert.time}</TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>

            <Card className="glass-card overflow-hidden">
                <CardHeader>
                    <CardTitle className="font-headline">Grafana Dashboard</CardTitle>
                    <CardDescription>
                        Embedded live metrics from your Grafana instance for advanced monitoring.
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="aspect-video w-full rounded-lg border border-border/50 bg-background/50 flex items-center justify-center">
                        <iframe
                            src="https://grafana.sentinelops.com/d/system-dashboard"
                            title="Grafana Dashboard"
                            className="w-full h-full"
                            style={{ minHeight: '600px' }}
                            onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.parentElement!.innerHTML = '<p class=\\"text-muted-foreground\\">Failed to load Grafana dashboard.</p>'; }}
                        />
                         <p className="text-muted-foreground hidden">Could not embed Grafana. Ensure the URL is correct and allows embedding.</p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
