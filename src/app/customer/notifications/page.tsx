
import CustomerRecordsPage from "@/components/customer/customer-records-page";

export default function NotificationsPage() {
    return (
        <CustomerRecordsPage
            type="notifications"
            title="Notifications"
            description="View quotation, production, order and delivery updates."
        />
    );
}
