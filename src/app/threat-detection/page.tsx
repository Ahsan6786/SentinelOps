import { PageHeader } from "@/components/shared/page-header";
import { AlertGenerator } from "./_components/alert-generator";
import { ThreatStatus } from "./_components/threat-status";

export default function ThreatDetectionPage() {
  return (
    <div className="container mx-auto py-6 px-4 md:px-8">
      <PageHeader
        title="AI Threat Detection"
        description="Leverage AI to monitor for threats and generate actionable security alerts."
      />
      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <ThreatStatus />
        </div>
        <div className="lg:col-span-3">
            <AlertGenerator />
        </div>
      </div>
    </div>
  );
}
