
import CustomerRecordsPage from "@/components/customer/customer-records-page";

export default function OrdersPage() {
    return (
        <CustomerRecordsPage
            type="orders"
            title="My Orders"
            description="Track confirmed orders, order values and expected delivery dates."
        />
    );
}
