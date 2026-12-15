
import {
    LayoutDashboard,
    Users,
    ShoppingCart,
    FileText,
    Truck,
    Boxes,
    Factory,
    ClipboardCheck,
    PackageCheck,
    BarChart3,
    Bell,
    History,
    Settings,
    UserCircle,
    Layers3,
    ClipboardList,
    Warehouse,
} from "lucide-react";

export const adminNavigation = [
    {
        title: "Overview",
        items: [
            { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
        ],
    },
    {
        title: "Sales & Customers",
        items: [
            { label: "Customers", href: "/admin/customers", icon: Users },
            { label: "Product Enquiries", href: "/admin/enquiries", icon: FileText },
            { label: "RFQ Management", href: "/admin/rfqs", icon: ClipboardList },
            { label: "Quotations", href: "/admin/quotations", icon: FileText },
            { label: "Customer Orders", href: "/admin/orders", icon: ShoppingCart },
            { label: "Sales History", href: "/admin/sales", icon: BarChart3 },
        ],
    },
    {
        title: "Procurement",
        items: [
            { label: "Suppliers", href: "/admin/suppliers", icon: Truck },
            { label: "Raw Materials", href: "/admin/raw-materials", icon: Boxes },
            { label: "Purchase Orders", href: "/admin/purchase-orders", icon: ShoppingCart },
            { label: "Goods Received (GRN)", href: "/admin/grn", icon: ClipboardCheck },
            { label: "Material Inward", href: "/admin/material-inward", icon: PackageCheck },
        ],
    },
    {
        title: "Inventory",
        items: [
            { label: "Inventory Overview", href: "/admin/inventory", icon: Warehouse },
            { label: "Raw Material Stock", href: "/admin/inventory/raw-materials", icon: Boxes },
            { label: "WIP Stock", href: "/admin/inventory/wip", icon: Layers3 },
            { label: "Finished Goods", href: "/admin/inventory/finished-goods", icon: PackageCheck },
            { label: "Stock Movements", href: "/admin/stock-movements", icon: History },
            { label: "Stock Adjustments", href: "/admin/stock-adjustments", icon: ClipboardList },
        ],
    },
    {
        title: "Production",
        items: [
            { label: "Production Dashboard", href: "/admin/production", icon: Factory },
            { label: "Production Planning", href: "/admin/production/planning", icon: ClipboardList },
            { label: "Production Orders", href: "/admin/production/orders", icon: FileText },
            { label: "Bill of Materials", href: "/admin/bom", icon: Layers3 },
            { label: "Material Consumption", href: "/admin/material-consumption", icon: Boxes },
            { label: "Quality Inspection", href: "/admin/quality", icon: ClipboardCheck },
            { label: "Wastage & Rejection", href: "/admin/wastage", icon: PackageCheck },
        ],
    },
    {
        title: "Dispatch & Delivery",
        items: [
            { label: "Packing Management", href: "/admin/packing", icon: PackageCheck },
            { label: "Dispatch Orders", href: "/admin/dispatch", icon: Truck },
            { label: "Delivery Challans", href: "/admin/delivery-challans", icon: FileText },
            { label: "Transporters", href: "/admin/transporters", icon: Truck },
            { label: "Delivery History", href: "/admin/delivery-history", icon: History },
        ],
    },
    {
        title: "Reports & Management",
        items: [
            { label: "Business Reports", href: "/admin/reports", icon: BarChart3 },
            { label: "Notifications", href: "/admin/notifications", icon: Bell },
            { label: "Activity Logs", href: "/admin/activity", icon: History },
            { label: "Admin Profile", href: "/admin/profile", icon: UserCircle },
            { label: "Settings", href: "/admin/settings", icon: Settings },
        ],
    },
];
