
export interface CustomerAccount {
    id: string;
    name: string;
    email: string;
    phone: string;
    company: string;
    address: string;
    role: "CUSTOMER";
}

export interface CustomerEnquiry {
    id: string;
    reference: string;
    subject: string;
    message: string;
    status: "NEW" | "IN_PROGRESS" | "QUOTED" | "CLOSED";
    createdAt: string;
}

export interface CustomerQuotation {
    id: string;
    reference: string;
    enquiryReference: string;
    items: {
        id: string;
        productName: string;
        quantity: number;
        unit: string;
        unitPrice: number;
        total: number;
    }[];
    subtotal: number;
    tax: number;
    grandTotal: number;
    status: "DRAFT" | "SENT" | "ACCEPTED" | "REJECTED" | "EXPIRED";
    validUntil: string;
    createdAt: string;
}

export interface CustomerOrder {
    id: string;
    reference: string;
    quotationReference: string;
    items: {
        productName: string;
        quantity: number;
        unit: string;
    }[];
    total: number;
    status:
    | "CONFIRMED"
    | "PRODUCTION"
    | "QUALITY_CHECK"
    | "READY"
    | "DISPATCHED"
    | "DELIVERED";
    orderDate: string;
    expectedCompletionDate: string;
    expectedDeliveryDate: string;
}

export interface CustomerProduction {
    id: string;
    orderReference: string;
    productName: string;
    plannedQuantity: number;
    completedQuantity: number;
    currentStage: string;
    progress: number;
    expectedCompletionDate: string;
    stages: {
        name: string;
        status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
        date: string | null;
    }[];
}

export interface CustomerDelivery {
    id: string;
    reference: string;
    orderReference: string;
    transporter: string;
    trackingNumber: string;
    vehicleNumber: string;
    status: string;
    dispatchDate: string | null;
    expectedDeliveryDate: string;
    deliveredDate: string | null;
    address: string;
    events: {
        title: string;
        description: string;
        date: string;
        completed: boolean;
    }[];
}

export interface CustomerDocument {
    id: string;
    name: string;
    category: string;
    reference: string;
    date: string;
    status: "AVAILABLE" | "PENDING";
}

export interface CustomerNotification {
    id: string;
    title: string;
    message: string;
    type: "ORDER" | "QUOTATION" | "PRODUCTION" | "DELIVERY" | "GENERAL";
    read: boolean;
    createdAt: string;
}
