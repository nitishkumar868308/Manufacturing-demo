
import type {
    User,
    ProductCategory,
    Product,
    Enquiry,
    Quotation,
    Order,
    AppNotification,
    ActivityLog,
    InventoryItem,
    CompanySettings,
    WebsiteContent,
} from "@/types";

const now = new Date().toISOString();

export const seedUsers: User[] = [
    {
        id: "admin_001",
        role: "admin",
        name: "Demo Administrator",
        email: "admin@demo.com",
        phone: "+00 0000000000",
        password: "Admin@123",
        status: "active",
        createdAt: now,
    },
    {
        id: "customer_001",
        role: "customer",
        name: "Alex Morgan",
        email: "customer@demo.com",
        phone: "+00 0000000001",
        password: "Customer@123",
        companyName: "Demo Engineering Ltd.",
        address: "Demo Business District",
        country: "Demo Country",
        status: "active",
        createdAt: now,
    },
];

export const seedCategories: ProductCategory[] = [
    {
        id: "cat_001",
        name: "Industrial Components",
        slug: "industrial-components",
        description: "Sample engineered industrial components.",
        status: "active",
    },
    {
        id: "cat_002",
        name: "Precision Parts",
        slug: "precision-parts",
        description: "Sample precision-engineered parts.",
        status: "active",
    },
    {
        id: "cat_003",
        name: "Custom Fabrication",
        slug: "custom-fabrication",
        description: "Made-to-requirement fabrication examples.",
        status: "active",
    },
];

export const seedProducts: Product[] = [
    {
        id: "product_001",
        name: "Precision Industrial Assembly",
        slug: "precision-industrial-assembly",
        code: "DEMO-001",
        categoryId: "cat_001",
        description:
            "Demonstration industrial assembly for configurable manufacturing requirements.",
        image:
            "https://images.unsplash.com/photo-1581092160562-40aa08e78837",
        gallery: [],
        material: "Configurable",
        dimensions: "Available on request",
        applications: ["Industrial Equipment", "Engineering"],
        specifications: [
            { label: "Material", value: "Configurable" },
            { label: "Finish", value: "Custom" },
            { label: "Dimensions", value: "On request" },
        ],
        variants: ["Standard", "Custom"],
        documents: [],
        status: "published",
        availability: "made_to_order",
        createdAt: now,
        updatedAt: now,
    },
    {
        id: "product_002",
        name: "CNC Machined Component",
        slug: "cnc-machined-component",
        code: "DEMO-002",
        categoryId: "cat_002",
        description:
            "Sample precision machined component with configurable specifications.",
        image:
            "https://images.unsplash.com/photo-1567789884554-0b844b597180",
        gallery: [],
        material: "Configurable metal",
        dimensions: "Custom dimensions",
        applications: ["Automotive", "Engineering"],
        specifications: [
            { label: "Manufacturing", value: "CNC Machining" },
            { label: "Tolerance", value: "As specified" },
        ],
        variants: ["Custom"],
        documents: [],
        status: "published",
        availability: "available",
        createdAt: now,
        updatedAt: now,
    },
    {
        id: "product_003",
        name: "Industrial Fabricated Structure",
        slug: "industrial-fabricated-structure",
        code: "DEMO-003",
        categoryId: "cat_003",
        description:
            "Example fabricated structure for industrial applications.",
        image:
            "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122",
        gallery: [],
        material: "Configurable",
        dimensions: "Project dependent",
        applications: ["Infrastructure", "Industrial Equipment"],
        specifications: [
            { label: "Process", value: "Fabrication" },
            { label: "Finish", value: "Custom" },
        ],
        variants: ["Custom"],
        documents: [],
        status: "published",
        availability: "made_to_order",
        createdAt: now,
        updatedAt: now,
    },
];

export const seedEnquiries: Enquiry[] = [
    {
        id: "enquiry_001",
        reference: "RFQ-DEMO-001",
        customerId: "customer_001",
        productId: "product_001",
        quantity: 100,
        specifications: "Sample specifications",
        requirements: "Demonstration customer requirement.",
        deliveryLocation: "Demo Location",
        expectedDeliveryDate: "",
        status: "new",
        internalNotes: "",
        createdAt: now,
        updatedAt: now,
    },
];

export const seedQuotations: Quotation[] = [];

export const seedOrders: Order[] = [];

export const seedNotifications: AppNotification[] = [
    {
        id: "notification_001",
        userId: "customer_001",
        title: "Welcome to the Customer Portal",
        message: "This is a demonstration notification.",
        type: "system",
        read: false,
        createdAt: now,
    },
];

export const seedActivities: ActivityLog[] = [
    {
        id: "activity_001",
        userId: "admin_001",
        action: "Demo initialized",
        description: "Initial demonstration records created.",
        entityType: "system",
        entityId: "system",
        createdAt: now,
    },
];

export const seedInventory: InventoryItem[] = [
    {
        id: "inventory_001",
        name: "Sample Industrial Material",
        code: "MAT-DEMO-001",
        availableQuantity: 250,
        minimumStock: 50,
        unit: "Units",
    },
    {
        id: "inventory_002",
        name: "Sample Component Material",
        code: "MAT-DEMO-002",
        availableQuantity: 25,
        minimumStock: 50,
        unit: "Units",
    },
];

export const seedCompanySettings: CompanySettings = {
    companyName: "Industrial Manufacturing",
    logo: "",
    email: "contact@example.com",
    phone: "+00 0000000000",
    address: "Business Address Placeholder",
    country: "Country Placeholder",
    currency: "USD",
    taxRate: 0,
};

export const seedWebsiteContent: WebsiteContent = {
    heroTitle: "Engineering Excellence. Manufacturing Precision.",
    heroDescription:
        "Discover engineered products, configurable manufacturing capabilities and industrial solutions.",
    heroImage:
        "https://images.unsplash.com/photo-1567789884554-0b844b597180",
    aboutTitle: "Built Around Engineering Precision",
    aboutDescription:
        "Explore a configurable manufacturing business platform designed to present products, capabilities and customer solutions.",
    capabilities: [
        "Precision Manufacturing",
        "Industrial Fabrication",
        "CNC Machining",
        "Assembly & Production",
        "Custom Manufacturing",
        "Quality Inspection",
    ],
    industries: [
        "Automotive",
        "Construction",
        "Engineering",
        "Industrial Equipment",
    ],
    contactEmail: "contact@example.com",
    contactPhone: "+00 0000000000",
    footerDescription:
        "Engineering and manufacturing solutions. Replace this demo content with verified company information.",
};
