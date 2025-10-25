import { PageHeader } from "@/components/shared/page-header";
import { WeeklySummary } from "./_components/weekly-summary";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Download } from "lucide-react";

export default function ReportsPage() {
  return (
    <div className="container mx-auto p-4 md:p-8">
      <PageHeader
        title="Reports"
        description="Generate and view weekly summaries of system performance and security events."
      />
      <div className="grid gap-8">
        <WeeklySummary />
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="font-headline">Download Reports</CardTitle>
            <CardDescription>
              Get detailed weekly reports in PDF or CSV format for your records.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex gap-4">
            <Button>
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
            <Button variant="secondary">
              <Download className="mr-2 h-4 w-4" />
              Download CSV
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
