import { PageHeader } from "@/components/shared/page-header";
import { MetricsDashboard } from "./_components/metrics-dashboard";

export default function DashboardPage() {
  return (
    <div className="container mx-auto py-6 px-4 md:px-8">
      <PageHeader
        title="System Dashboard"
        description="Monitor real-time system health and performance metrics."
      />
      <MetricsDashboard />
    </div>
  );
}
