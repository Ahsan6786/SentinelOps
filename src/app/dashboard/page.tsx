import { PageHeader } from "@/components/shared/page-header";
import { MetricsDashboard } from "./_components/metrics-dashboard";

export default function DashboardPage() {
  return (
    <div className="container mx-auto p-0 sm:p-4 md:p-6">
      <PageHeader
        title="System Dashboard"
        description="Monitor real-time system health and performance metrics."
      />
      <MetricsDashboard />
    </div>
  );
}
