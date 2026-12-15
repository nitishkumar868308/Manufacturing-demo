
"use client";

import { useEffect, useState } from "react";
import CustomerPageHeading from "@/components/customer/customer-page-heading";
import CustomerDataTable from "@/components/customer/customer-data-table";
import CustomerStatus from "@/components/customer/customer-status";
import { STORAGE_KEYS } from "@/lib/storage/keys";

type RecordType =
    | "enquiries"
    | "quotations"
    | "orders"
    | "production"
    | "deliveries"
    | "documents"
    | "notifications";

type CustomerRecordRow = Record<
    string,
    string | number | undefined
>;

const storageKeys: Record<RecordType, string> = {
    enquiries: STORAGE_KEYS.customerPortalEnquiries,
    quotations: STORAGE_KEYS.customerPortalQuotations,
    orders: STORAGE_KEYS.customerPortalOrders,
    production: STORAGE_KEYS.customerPortalProduction,
    deliveries: STORAGE_KEYS.customerPortalDeliveries,
    documents: STORAGE_KEYS.customerPortalDocuments,
    notifications: STORAGE_KEYS.customerPortalNotifications,
};

function formatDate(value: unknown) {
    if (!value) return "—";
    const date = new Date(String(value));
    return Number.isNaN(date.getTime()) ? String(value) : date.toLocaleDateString();
}

export default function CustomerRecordsPage({
    type,
    title,
    description,
}: {
    type: RecordType;
    title: string;
    description: string;
}) {
    const [rows, setRows] = useState<CustomerRecordRow[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(storageKeys[type]);
            const records = raw ? JSON.parse(raw) : [];

            const mapped: CustomerRecordRow[] = (
                Array.isArray(records) ? records : []
            ).map((item: Record<string, unknown>): CustomerRecordRow => {
                if (type === "enquiries") {
                    return {
                        id: String(item.id),
                        reference: String(item.reference),
                        subject: String(item.subject),
                        status: String(item.status),
                        createdAt: formatDate(item.createdAt),
                    };
                }

                if (type === "quotations") {
                    return {
                        id: String(item.id),
                        reference: String(item.reference),
                        enquiry: String(item.enquiryReference),
                        amount: `₹${Number(item.grandTotal || 0).toLocaleString("en-IN")}`,
                        validUntil: formatDate(item.validUntil),
                        status: String(item.status),
                    };
                }

                if (type === "orders") {
                    return {
                        id: String(item.id),
                        reference: String(item.reference),
                        quotation: String(item.quotationReference),
                        amount: `₹${Number(item.total || 0).toLocaleString("en-IN")}`,
                        expected: formatDate(item.expectedDeliveryDate),
                        status: String(item.status),
                    };
                }

                if (type === "production") {
                    return {
                        id: String(item.id),
                        order: String(item.orderReference),
                        product: String(item.productName),
                        quantity: `${item.completedQuantity ?? 0} / ${item.plannedQuantity ?? 0}`,
                        stage: String(item.currentStage),
                        progress: `${item.progress ?? 0}%`,
                        expected: formatDate(item.expectedCompletionDate),
                    };
                }

                if (type === "deliveries") {
                    return {
                        id: String(item.id),
                        reference: String(item.reference),
                        order: String(item.orderReference),
                        transporter: String(item.transporter),
                        tracking: String(item.trackingNumber),
                        expected: formatDate(item.expectedDeliveryDate),
                        status: String(item.status),
                    };
                }

                if (type === "documents") {
                    return {
                        id: String(item.id),
                        name: String(item.name),
                        category: String(item.category),
                        reference: String(item.reference),
                        date: formatDate(item.date),
                        status: String(item.status),
                    };
                }

                return {
                    id: String(item.id),
                    title: String(item.title),
                    message: String(item.message),
                    type: String(item.type),
                    date: formatDate(item.createdAt),
                    status: item.read ? "READ" : "UNREAD",
                };
            });

            setRows(mapped);
        } catch {
            setRows([]);
        } finally {
            setLoading(false);
        }
    }, [type]);

    const columnsByType: Record<RecordType, { key: string; label: string }[]> = {
        enquiries: [
            { key: "reference", label: "Reference" },
            { key: "subject", label: "Subject" },
            { key: "status", label: "Status" },
            { key: "createdAt", label: "Submitted" },
        ],
        quotations: [
            { key: "reference", label: "Quotation" },
            { key: "enquiry", label: "Enquiry" },
            { key: "amount", label: "Total" },
            { key: "validUntil", label: "Valid Until" },
            { key: "status", label: "Status" },
        ],
        orders: [
            { key: "reference", label: "Order" },
            { key: "quotation", label: "Quotation" },
            { key: "amount", label: "Order Value" },
            { key: "expected", label: "Expected Delivery" },
            { key: "status", label: "Status" },
        ],
        production: [
            { key: "order", label: "Order" },
            { key: "product", label: "Product" },
            { key: "quantity", label: "Completed / Planned" },
            { key: "stage", label: "Current Stage" },
            { key: "progress", label: "Progress" },
            { key: "expected", label: "Expected Completion" },
        ],
        deliveries: [
            { key: "reference", label: "Dispatch" },
            { key: "order", label: "Order" },
            { key: "transporter", label: "Transporter" },
            { key: "tracking", label: "Tracking Reference" },
            { key: "expected", label: "Expected Delivery" },
            { key: "status", label: "Status" },
        ],
        documents: [
            { key: "name", label: "Document" },
            { key: "category", label: "Category" },
            { key: "reference", label: "Reference" },
            { key: "date", label: "Date" },
            { key: "status", label: "Status" },
        ],
        notifications: [
            { key: "title", label: "Notification" },
            { key: "message", label: "Details" },
            { key: "type", label: "Type" },
            { key: "date", label: "Date" },
            { key: "status", label: "Read Status" },
        ],
    };

    return (
        <>
            <CustomerPageHeading title={title} description={description} />
            {loading ? (
                <div className="h-64 animate-pulse rounded-xl border border-[var(--border)] bg-[var(--surface)]" />
            ) : (
                <CustomerDataTable
                    columns={columnsByType[type]}
                    rows={rows}
                    emptyMessage={`No ${title.toLowerCase()} found.`}
                />
            )}
        </>
    );
}
