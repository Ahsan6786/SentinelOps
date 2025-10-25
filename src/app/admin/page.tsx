import { PageHeader } from "@/components/shared/page-header";
import { AdminContent } from "./_components/admin-content";

export default function AdminPage() {
    return (
        <div className="container mx-auto p-4 md:p-8">
            <PageHeader
                title="Admin Panel"
                description="Configure system settings, manage alerts, and view advanced dashboards."
            />
            <AdminContent />
        </div>
    );
}
