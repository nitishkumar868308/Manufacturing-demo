
export type UserRole = "admin" | "customer";

export type RecordStatus =
    | "active"
    | "inactive"
    | "archived";

export type ProductStatus = "published" | "draft";

export type EnquiryStatus =
    | "new"
    | "under_review"
    | "awaiting_information"
    | "quotation_prepared"
    | "quotation_sent"
    | "converted"
    | "closed";

export type QuotationStatus =
    | "draft"
    | "sent"
    | "accepted"
    | "rejected"
    | "expired";

export type OrderStatus =
    | "pending"
    | "confirmed"
    | "in_production"
    | "quality_inspection"
    | "ready_for_dispatch"
    | "dispatched"
    | "delivered"
    | "cancelled";

export interface User {
    id: string;
    role: UserRole;
    name: string;
    email: string;
    phone: string;
    password?: string;
    companyName?: string;
    address?: string;
    country?: string;
    status: RecordStatus;
    createdAt: string;
}

export interface ProductCategory {
    id: string;
    name: string;
    slug: string;
    description: string;
    status: RecordStatus;
}

export interface ProductSpecification {
    label: string;
    value: string;
}

export interface Product {
    id: string;
    name: string;
    slug: string;
    code: string;
    categoryId: string;
    description: string;
    image: string;
    gallery: string[];
    material: string;
    dimensions: string;
    applications: string[];
    specifications: ProductSpecification[];
    variants: string[];
    documents: string[];
    status: ProductStatus;
    availability: "available" | "made_to_order" | "unavailable";
    createdAt: string;
    updatedAt: string;
}

export interface Enquiry {
    id: string;
    reference: string;
    customerId: string;
    productId: string;
    quantity: number;
    specifications: string;
    requirements: string;
    deliveryLocation: string;
    expectedDeliveryDate: string;
    attachment?: string;
    status: EnquiryStatus;
    internalNotes: string;
    createdAt: string;
    updatedAt: string;
}

export interface QuotationItem {
    productId: string;
    description: string;
    quantity: number;
    unitPrice: number;
    discount: number;
    total: number;
}

export interface Quotation {
    id: string;
    reference: string;
    enquiryId: string;
    customerId: string;
    items: QuotationItem[];
    currency: string;
    subtotal: number;
    discount: number;
    taxRate: number;
    taxAmount: number;
    deliveryCharges: number;
    grandTotal: number;
    validityDate: string;
    terms: string;
    status: QuotationStatus;
    createdAt: string;
    updatedAt: string;
}

export interface OrderItem {
    productId: string;
    productName: string;
    quantity: number;
    unitPrice: number;
    total: number;
}

export interface Order {
    id: string;
    reference: string;
    customerId: string;
    quotationId: string;
    items: OrderItem[];
    total: number;
    currency: string;
    status: OrderStatus;
    expectedDeliveryDate: string;
    productionStage: string;
    internalNotes: string;
    createdAt: string;
    updatedAt: string;
}

export interface AppNotification {
    id: string;
    userId: string;
    title: string;
    message: string;
    type: "enquiry" | "quotation" | "order" | "system";
    read: boolean;
    createdAt: string;
}

export interface ActivityLog {
    id: string;
    userId: string;
    action: string;
    description: string;
    entityType: string;
    entityId: string;
    createdAt: string;
}

export interface InventoryItem {
    id: string;
    name: string;
    code: string;
    availableQuantity: number;
    minimumStock: number;
    unit: string;
}

export interface CompanySettings {
    companyName: string;
    logo: string;
    email: string;
    phone: string;
    address: string;
    country: string;
    currency: string;
    taxRate: number;
}

export interface WebsiteContent {
    heroTitle: string;
    heroDescription: string;
    heroImage: string;
    aboutTitle: string;
    aboutDescription: string;
    capabilities: string[];
    industries: string[];
    contactEmail: string;
    contactPhone: string;
    footerDescription: string;
}

export * from "./manufacturing";
export * from "./customer-portal";
