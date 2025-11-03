import { PageHeader } from "@/components/shared/page-header";
import { ThreatStatus } from "./_components/threat-status";

export default function ThreatDetectionPage() {
  return (
    <div className="container mx-auto p-0 sm:p-4 md:p-6">
      <PageHeader
        title="Threat Detection"
        description="Monitor for threats and generate actionable security alerts."
      />
      <div className="grid gap-8">
        <div className="max-w-md mx-auto w-full">
          <ThreatStatus />
        </div>
      </div>
    </div>
  );
}
