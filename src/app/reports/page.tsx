"use client";

import { PageHeader } from "@/components/shared/page-header";
import { WeeklySummary } from "./_components/weekly-summary";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";

export default function ReportsPage() {
  const handleDownload = (format: 'pdf' | 'csv' | 'log') => {
    let url = '#';
    let filename = 'report';

    switch (format) {
      case 'pdf':
        url = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
        filename = `weekly_summary_${new Date().toISOString().split('T')[0]}.pdf`;
        break;
      case 'csv':
        url = 'data:text/csv;charset=utf-8,header1,header2\nvalue1,value2';
        filename = `weekly_summary_${new Date().toISOString().split('T')[0]}.csv`;
        break;
      case 'log':
        url = 'https://sentinelops-backend-3.onrender.com/reports';
        filename = `sentinelops_logs_${new IDate().toISOString().split('T')[0]}.log`;
        break;
    }

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', filename);
    link.setAttribute('target', '_blank');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className="container mx-auto p-0 sm:p-4 md:p-6">
      <PageHeader
        title="Reports"
        description="Generate and view weekly summaries of system performance and security events."
      />
      <div className="grid gap-8 lg:grid-cols-2">
        <WeeklySummary />
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-headline">Download Reports</CardTitle>
            <CardDescription>
              Get detailed weekly reports and the latest system logs.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col sm:flex-row gap-4">
            <Button onClick={() => handleDownload('pdf')} className="w-full sm:w-auto">
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="secondary" onClick={() => handleDownload('csv')} className="w-full sm:w-auto">
              <Download className="mr-2 h-4 w-4" />
              Download CSV
            </Button>
            <Button variant="outline" onClick={() => handleDownload('log')} className="w-full sm:w-auto">
              <Download className="mr-2 h-4 w-4" />
              Download Logs
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
