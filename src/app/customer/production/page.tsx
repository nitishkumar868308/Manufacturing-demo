
import CustomerRecordsPage from "@/components/customer/customer-records-page";

export default function ProductionPage() {
    return (
        <CustomerRecordsPage
            type="production"
            title="Production Tracking"
            description="See production stages, completed quantities and expected completion."
        />
    );
}
