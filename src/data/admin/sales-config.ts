
export type SalesModule = "customers" | "enquiries" | "rfqs";

export type SalesField = {
    name: string;
    label: string;
    type?: "text" | "email" | "tel" | "number" | "date" | "textarea" | "select";
    required?: boolean;
    options?: string[];
    placeholder?: string;
};

export type SalesRecord = {
    id: string;
    createdAt: string;
    updatedAt?: string;
    [key: string]: string | undefined;
};

export const salesConfigs: Record<
    SalesModule,
    {
        title: string;
        description: string;
        storageKey: string;
        singular: string;
        fields: SalesField[];
        columns: { key: string; label: string }[];
        statuses: string[];
        seed: SalesRecord[];
    }
> = {
    customers: {
        title: "Customer Management",
        description: "Manage customer accounts, company details and business relationships.",
        storageKey: "industrial_admin_customers",
        singular: "Customer",
        statuses: ["Active", "Inactive", "Prospect"],
        fields: [
            { name: "company", label: "Company Name", required: true, placeholder: "Enter company name" },
            { name: "contactPerson", label: "Contact Person", required: true },
            { name: "email", label: "Email Address", type: "email", required: true },
            { name: "phone", label: "Phone Number", type: "tel", required: true },
            { name: "city", label: "City" },
            { name: "country", label: "Country" },
            { name: "address", label: "Business Address", type: "textarea" },
            { name: "status", label: "Status", type: "select", required: true, options: ["Active", "Inactive", "Prospect"] },
        ],
        columns: [
            { key: "company", label: "Company" },
            { key: "contactPerson", label: "Contact Person" },
            { key: "email", label: "Email" },
            { key: "phone", label: "Phone" },
            { key: "city", label: "City" },
            { key: "status", label: "Status" },
        ],
        seed: [
            {
                id: "CUS-DEMO-001",
                company: "Demo Industrial Solutions",
                contactPerson: "Demo Contact A",
                email: "customer@demo.com",
                phone: "+91 90000 00001",
                city: "Demo City",
                country: "India",
                address: "Demo business address",
                status: "Active",
                createdAt: "2026-12-01T10:00:00.000Z",
            },
            {
                id: "CUS-DEMO-002",
                company: "Sample Engineering Works",
                contactPerson: "Demo Contact B",
                email: "buyer@example.com",
                phone: "+91 90000 00002",
                city: "Sample City",
                country: "India",
                address: "Sample business address",
                status: "Prospect",
                createdAt: "2026-12-02T10:00:00.000Z",
            },
        ],
    },

    enquiries: {
        title: "Product Enquiries",
        description: "Review customer enquiries and manage responses and follow-ups.",
        storageKey: "industrial_admin_enquiries",
        singular: "Enquiry",
        statuses: ["New", "Under Review", "Responded", "Converted", "Closed"],
        fields: [
            { name: "reference", label: "Enquiry Reference", required: true },
            { name: "customerName", label: "Customer / Company", required: true },
            { name: "email", label: "Customer Email", type: "email", required: true },
            { name: "phone", label: "Phone Number", type: "tel" },
            { name: "subject", label: "Enquiry Subject", required: true },
            { name: "productName", label: "Product", required: true },
            { name: "quantity", label: "Required Quantity", type: "number", required: true },
            { name: "message", label: "Enquiry Details", type: "textarea" },
            { name: "status", label: "Status", type: "select", required: true, options: ["New", "Under Review", "Responded", "Converted", "Closed"] },
        ],
        columns: [
            { key: "reference", label: "Reference" },
            { key: "customerName", label: "Customer" },
            { key: "subject", label: "Subject" },
            { key: "productName", label: "Product" },
            { key: "quantity", label: "Quantity" },
            { key: "status", label: "Status" },
        ],
        seed: [
            {
                id: "ENQ-DEMO-001",
                reference: "ENQ-2026-001",
                customerName: "Demo Industrial Solutions",
                email: "customer@demo.com",
                phone: "+91 90000 00001",
                subject: "Steel frame requirement",
                productName: "Industrial Steel Frames",
                quantity: "100",
                message: "Sample enquiry for demonstration.",
                status: "Under Review",
                createdAt: "2026-12-03T10:00:00.000Z",
            },
        ],
    },

    rfqs: {
        title: "Request for Quotation",
        description: "Manage RFQs, requested specifications and quotation follow-ups.",
        storageKey: "industrial_admin_rfqs",
        singular: "RFQ",
        statuses: ["Received", "Reviewing", "Quotation Prepared", "Accepted", "Rejected"],
        fields: [
            { name: "reference", label: "RFQ Reference", required: true },
            { name: "customerName", label: "Customer / Company", required: true },
            { name: "email", label: "Customer Email", type: "email", required: true },
            { name: "productName", label: "Required Product", required: true },
            { name: "quantity", label: "Required Quantity", type: "number", required: true },
            { name: "targetDate", label: "Required Delivery Date", type: "date" },
            { name: "specifications", label: "Technical Specifications", type: "textarea" },
            { name: "notes", label: "Internal Notes", type: "textarea" },
            { name: "status", label: "Status", type: "select", required: true, options: ["Received", "Reviewing", "Quotation Prepared", "Accepted", "Rejected"] },
        ],
        columns: [
            { key: "reference", label: "RFQ Reference" },
            { key: "customerName", label: "Customer" },
            { key: "productName", label: "Product" },
            { key: "quantity", label: "Quantity" },
            { key: "targetDate", label: "Required By" },
            { key: "status", label: "Status" },
        ],
        seed: [
            {
                id: "RFQ-DEMO-001",
                reference: "RFQ-2026-001",
                customerName: "Sample Engineering Works",
                email: "buyer@example.com",
                productName: "Fabricated Metal Components",
                quantity: "250",
                targetDate: "2027-01-15",
                specifications: "Sample specifications for demonstration.",
                notes: "Demo RFQ record.",
                status: "Received",
                createdAt: "2026-12-04T10:00:00.000Z",
            },
        ],
    },
};
