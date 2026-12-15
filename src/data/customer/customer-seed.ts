
import type {
    CustomerAccount,
    CustomerEnquiry,
    CustomerQuotation,
    CustomerOrder,
    CustomerProduction,
    CustomerDelivery,
    CustomerDocument,
    CustomerNotification,
} from "@/types/customer-portal";

export const demoCustomer: CustomerAccount = {
    id: "demo-customer-001",
    name: "Demo Customer",
    email: "customer@demo.com",
    phone: "+91 9000000000",
    company: "Demo Industrial Customer",
    address: "Demo Business Address",
    role: "CUSTOMER",
};

export const customerSeedEnquiries: CustomerEnquiry[] = [
    {
        id: "ce-001",
        reference: "ENQ-DEMO-001",
        subject: "Industrial Steel Frame Requirement",
        message: "Requirement for 100 industrial steel frames.",
        status: "QUOTED",
        createdAt: "2026-12-10",
    },
];

export const customerSeedQuotations: CustomerQuotation[] = [
    {
        id: "cq-001",
        reference: "QT-DEMO-001",
        enquiryReference: "ENQ-DEMO-001",
        items: [
            {
                id: "cqi-001",
                productName: "Industrial Steel Frame",
                quantity: 100,
                unit: "PCS",
                unitPrice: 2500,
                total: 250000,
            },
        ],
        subtotal: 250000,
        tax: 0,
        grandTotal: 250000,
        status: "SENT",
        validUntil: "2027-01-15",
        createdAt: "2026-12-12",
    },
];

export const customerSeedOrders: CustomerOrder[] = [
    {
        id: "co-001",
        reference: "ORD-DEMO-001",
        quotationReference: "QT-DEMO-001",
        items: [
            {
                productName: "Industrial Steel Frame",
                quantity: 100,
                unit: "PCS",
            },
        ],
        total: 250000,
        status: "PRODUCTION",
        orderDate: "2026-12-13",
        expectedCompletionDate: "2027-01-05",
        expectedDeliveryDate: "2027-01-12",
    },
];

export const customerSeedProduction: CustomerProduction[] = [
    {
        id: "cp-001",
        orderReference: "ORD-DEMO-001",
        productName: "Industrial Steel Frame",
        plannedQuantity: 100,
        completedQuantity: 40,
        currentStage: "Fabrication",
        progress: 40,
        expectedCompletionDate: "2027-01-05",
        stages: [
            { name: "Order Confirmed", status: "COMPLETED", date: "2026-12-13" },
            { name: "Material Planning", status: "COMPLETED", date: "2026-12-14" },
            { name: "Material Issue", status: "COMPLETED", date: "2026-12-15" },
            { name: "Fabrication", status: "IN_PROGRESS", date: null },
            { name: "Quality Inspection", status: "PENDING", date: null },
            { name: "Production Completed", status: "PENDING", date: null },
        ],
    },
];

export const customerSeedDeliveries: CustomerDelivery[] = [
    {
        id: "cd-001",
        reference: "DSP-DEMO-001",
        orderReference: "ORD-DEMO-001",
        transporter: "Awaiting dispatch",
        trackingNumber: "Not assigned",
        vehicleNumber: "Not assigned",
        status: "PENDING",
        dispatchDate: null,
        expectedDeliveryDate: "2027-01-12",
        deliveredDate: null,
        address: demoCustomer.address,
        events: [
            {
                title: "Order confirmed",
                description: "Customer order has been confirmed.",
                date: "2026-12-13",
                completed: true,
            },
            {
                title: "Production",
                description: "Manufacturing is currently in progress.",
                date: "2026-12-15",
                completed: true,
            },
            {
                title: "Ready for dispatch",
                description: "Awaiting production and quality completion.",
                date: "2027-01-05",
                completed: false,
            },
            {
                title: "Dispatched",
                description: "Transport and tracking details will appear here.",
                date: "2027-01-07",
                completed: false,
            },
            {
                title: "Delivered",
                description: "Delivery confirmation will appear here.",
                date: "2027-01-12",
                completed: false,
            },
        ],
    },
];

export const customerSeedDocuments: CustomerDocument[] = [
    {
        id: "doc-001",
        name: "Quotation QT-DEMO-001",
        category: "Quotation",
        reference: "QT-DEMO-001",
        date: "2026-12-12",
        status: "AVAILABLE",
    },
    {
        id: "doc-002",
        name: "Order Confirmation ORD-DEMO-001",
        category: "Order",
        reference: "ORD-DEMO-001",
        date: "2026-12-13",
        status: "AVAILABLE",
    },
];

export const customerSeedNotifications: CustomerNotification[] = [
    {
        id: "cn-001",
        title: "Quotation prepared",
        message: "Quotation QT-DEMO-001 is available for review.",
        type: "QUOTATION",
        read: false,
        createdAt: "2026-12-12T10:00:00.000Z",
    },
    {
        id: "cn-002",
        title: "Production started",
        message: "Production has started for order ORD-DEMO-001.",
        type: "PRODUCTION",
        read: false,
        createdAt: "2026-12-15T09:00:00.000Z",
    },
];
