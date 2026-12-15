
"use client";

import { useEffect, useMemo, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";
import {
    Plus, Search, Pencil, Trash2, Eye, Download, X,
    RefreshCw, Package, ClipboardList, FileText,
} from "lucide-react";

type FieldConfig = {
    name: string;
    label: string;
    type?: "text" | "number" | "date" | "email" | "textarea" | "select";
    required?: boolean;
    options?: string[];
};

type ERPRecord = {
    id: string;
    [key: string]: string;
};

type ModuleConfig = {
    title: string;
    description: string;
    storageKey: string;
    fields: FieldConfig[];
    columns: string[];
    statuses: string[];
    seed?: ERPRecord[];
};

const commonStatuses = [
    "Draft", "Pending", "In Progress", "Approved",
    "Completed", "Rejected", "Cancelled",
];

const makeRecord = (
    id: string,
    values: Record<string, string>
): ERPRecord => ({ id, ...values });

const configs: Record<string, ModuleConfig> = {
    quotations: {
        title: "Product Quotations",
        description: "Create, manage and share customer quotations.",
        storageKey: "industrial_admin_quotations",
        fields: [
            { name: "reference", label: "Quotation Reference", required: true },
            { name: "customerName", label: "Customer / Company", required: true },
            { name: "customerEmail", label: "Customer Email", type: "email" },
            { name: "enquiryReference", label: "Enquiry Reference" },
            { name: "productName", label: "Product", required: true },
            { name: "quantity", label: "Quantity", type: "number", required: true },
            { name: "unitPrice", label: "Unit Price", type: "number", required: true },
            { name: "grandTotal", label: "Total Amount", type: "number", required: true },
            { name: "validUntil", label: "Valid Until", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Draft", "Sent", "Accepted", "Rejected", "Expired"] },
            { name: "notes", label: "Terms / Notes", type: "textarea" },
        ],
        columns: ["reference", "customerName", "productName", "quantity", "grandTotal", "validUntil", "status"],
        statuses: ["Draft", "Sent", "Accepted", "Rejected", "Expired"],
        seed: [
            makeRecord("qt-demo-1", {
                reference: "QT-2026-001",
                customerName: "Demo Customer",
                customerEmail: "customer@demo.com",
                enquiryReference: "ENQ-2026-001",
                productName: "Industrial Steel Frames",
                quantity: "100",
                unitPrice: "2500",
                grandTotal: "250000",
                validUntil: "2027-01-15",
                status: "Sent",
                notes: "Demo quotation. Subject to final approval.",
            }),
        ],
    },

    orders: {
        title: "Customer Orders",
        description: "Confirm orders and monitor order fulfilment.",
        storageKey: "industrial_admin_orders",
        fields: [
            { name: "reference", label: "Order Reference", required: true },
            { name: "customerName", label: "Customer / Company", required: true },
            { name: "customerEmail", label: "Customer Email", type: "email" },
            { name: "quotationReference", label: "Quotation Reference" },
            { name: "productName", label: "Product", required: true },
            { name: "quantity", label: "Quantity", type: "number", required: true },
            { name: "total", label: "Order Total", type: "number" },
            { name: "orderDate", label: "Order Date", type: "date" },
            { name: "expectedDeliveryDate", label: "Expected Delivery", type: "date" },
            { name: "status", label: "Order Status", type: "select", options: ["Confirmed", "Production", "Quality Inspection", "Ready for Dispatch", "Dispatched", "Delivered", "Cancelled"] },
            { name: "notes", label: "Notes", type: "textarea" },
        ],
        columns: ["reference", "customerName", "productName", "quantity", "total", "expectedDeliveryDate", "status"],
        statuses: ["Confirmed", "Production", "Quality Inspection", "Ready for Dispatch", "Dispatched", "Delivered", "Cancelled"],
    },

    suppliers: {
        title: "Supplier Management",
        description: "Manage supplier contacts and procurement relationships.",
        storageKey: "industrial_admin_suppliers",
        fields: [
            { name: "name", label: "Supplier / Company Name", required: true },
            { name: "contactPerson", label: "Contact Person" },
            { name: "email", label: "Email", type: "email" },
            { name: "phone", label: "Phone" },
            { name: "city", label: "City" },
            { name: "country", label: "Country" },
            { name: "category", label: "Material Category" },
            { name: "status", label: "Status", type: "select", options: ["Active", "Inactive", "Pending"] },
        ],
        columns: ["name", "contactPerson", "email", "phone", "city", "category", "status"],
        statuses: ["Active", "Inactive", "Pending"],
    },

    "raw-materials": {
        title: "Raw Material Catalogue",
        description: "Maintain material specifications and reorder levels.",
        storageKey: "industrial_admin_raw_materials",
        fields: [
            { name: "name", label: "Material Name", required: true },
            { name: "code", label: "Material Code", required: true },
            { name: "category", label: "Category" },
            { name: "unit", label: "Unit (kg, pcs, litre)" },
            { name: "currentStock", label: "Current Stock", type: "number" },
            { name: "reorderLevel", label: "Reorder Level", type: "number" },
            { name: "unitCost", label: "Unit Cost", type: "number" },
            { name: "status", label: "Status", type: "select", options: ["Active", "Inactive", "Low Stock"] },
        ],
        columns: ["name", "code", "category", "unit", "currentStock", "reorderLevel", "unitCost", "status"],
        statuses: ["Active", "Inactive", "Low Stock"],
    },

    "purchase-orders": {
        title: "Purchase Orders",
        description: "Create and track raw material purchase orders.",
        storageKey: "industrial_admin_purchase_orders",
        fields: [
            { name: "reference", label: "PO Reference", required: true },
            { name: "supplier", label: "Supplier", required: true },
            { name: "material", label: "Material", required: true },
            { name: "quantity", label: "Quantity", type: "number", required: true },
            { name: "unit", label: "Unit" },
            { name: "totalAmount", label: "Total Amount", type: "number" },
            { name: "orderDate", label: "Order Date", type: "date" },
            { name: "expectedDate", label: "Expected Delivery", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Draft", "Sent", "Approved", "Partially Received", "Received", "Cancelled"] },
        ],
        columns: ["reference", "supplier", "material", "quantity", "totalAmount", "expectedDate", "status"],
        statuses: ["Draft", "Sent", "Approved", "Partially Received", "Received", "Cancelled"],
    },

    grn: {
        title: "Goods Received Notes (GRN)",
        description: "Record goods received against purchase orders.",
        storageKey: "industrial_admin_grn",
        fields: [
            { name: "reference", label: "GRN Reference", required: true },
            { name: "purchaseOrder", label: "Purchase Order Reference" },
            { name: "supplier", label: "Supplier" },
            { name: "material", label: "Material" },
            { name: "orderedQuantity", label: "Ordered Quantity", type: "number" },
            { name: "receivedQuantity", label: "Received Quantity", type: "number", required: true },
            { name: "receivedDate", label: "Received Date", type: "date" },
            { name: "status", label: "Inspection Status", type: "select", options: ["Pending Inspection", "Accepted", "Partially Accepted", "Rejected"] },
            { name: "notes", label: "Notes", type: "textarea" },
        ],
        columns: ["reference", "purchaseOrder", "supplier", "material", "receivedQuantity", "receivedDate", "status"],
        statuses: ["Pending Inspection", "Accepted", "Partially Accepted", "Rejected"],
    },

    "material-inward": {
        title: "Material Inward",
        description: "Register incoming material and inward references.",
        storageKey: "industrial_admin_material_inward",
        fields: [
            { name: "reference", label: "Inward Reference", required: true },
            { name: "grnReference", label: "GRN Reference" },
            { name: "material", label: "Material" },
            { name: "supplier", label: "Supplier" },
            { name: "quantity", label: "Quantity", type: "number" },
            { name: "unit", label: "Unit" },
            { name: "date", label: "Inward Date", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Received", "Inspection Pending", "Stored", "Rejected"] },
        ],
        columns: ["reference", "grnReference", "material", "supplier", "quantity", "unit", "date", "status"],
        statuses: ["Received", "Inspection Pending", "Stored", "Rejected"],
    },

    inventory: {
        title: "Inventory Overview",
        description: "Overview of raw material, work-in-progress and finished stock.",
        storageKey: "industrial_admin_inventory_overview",
        fields: [
            { name: "itemName", label: "Item Name", required: true },
            { name: "itemCode", label: "Item Code" },
            { name: "category", label: "Stock Category", type: "select", options: ["Raw Material", "Work In Progress", "Finished Goods"] },
            { name: "quantity", label: "Quantity", type: "number" },
            { name: "reserved", label: "Reserved Quantity", type: "number" },
            { name: "unit", label: "Unit" },
            { name: "location", label: "Storage Location" },
            { name: "status", label: "Status", type: "select", options: ["Available", "Low Stock", "Reserved", "Out of Stock"] },
        ],
        columns: ["itemName", "itemCode", "category", "quantity", "reserved", "unit", "location", "status"],
        statuses: ["Available", "Low Stock", "Reserved", "Out of Stock"],
    },

    "inventory-raw": {
        title: "Raw Material Stock",
        description: "Track available raw materials and stock levels.",
        storageKey: "industrial_admin_raw_stock",
        fields: [
            { name: "material", label: "Material", required: true },
            { name: "code", label: "Material Code" },
            { name: "quantity", label: "Available Quantity", type: "number" },
            { name: "unit", label: "Unit" },
            { name: "reorderLevel", label: "Reorder Level", type: "number" },
            { name: "location", label: "Location" },
            { name: "status", label: "Status", type: "select", options: ["Available", "Low Stock", "Out of Stock"] },
        ],
        columns: ["material", "code", "quantity", "unit", "reorderLevel", "location", "status"],
        statuses: ["Available", "Low Stock", "Out of Stock"],
    },

    "inventory-wip": {
        title: "Work In Progress Stock",
        description: "Track material currently in production stages.",
        storageKey: "industrial_admin_wip_stock",
        fields: [
            { name: "productionOrder", label: "Production Order" },
            { name: "product", label: "Product", required: true },
            { name: "stage", label: "Current Stage" },
            { name: "quantity", label: "WIP Quantity", type: "number" },
            { name: "unit", label: "Unit" },
            { name: "startDate", label: "Start Date", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Queued", "In Progress", "On Hold", "Completed"] },
        ],
        columns: ["productionOrder", "product", "stage", "quantity", "unit", "startDate", "status"],
        statuses: ["Queued", "In Progress", "On Hold", "Completed"],
    },

    "inventory-finished": {
        title: "Finished Goods Stock",
        description: "Monitor finished goods, reservations and availability.",
        storageKey: "industrial_admin_finished_stock",
        fields: [
            { name: "product", label: "Product", required: true },
            { name: "code", label: "Product Code" },
            { name: "quantity", label: "Total Quantity", type: "number" },
            { name: "reserved", label: "Reserved Quantity", type: "number" },
            { name: "available", label: "Available Quantity", type: "number" },
            { name: "unit", label: "Unit" },
            { name: "location", label: "Location" },
            { name: "status", label: "Status", type: "select", options: ["Available", "Reserved", "Low Stock", "Dispatched"] },
        ],
        columns: ["product", "code", "quantity", "reserved", "available", "unit", "location", "status"],
        statuses: ["Available", "Reserved", "Low Stock", "Dispatched"],
    },

    "stock-movements": {
        title: "Stock Movement History",
        description: "Maintain traceable stock movement entries.",
        storageKey: "industrial_admin_stock_movements",
        fields: [
            { name: "reference", label: "Movement Reference", required: true },
            { name: "item", label: "Material / Product" },
            { name: "movementType", label: "Movement Type", type: "select", options: ["Inward", "Issue to Production", "Production Output", "Reservation", "Dispatch", "Adjustment"] },
            { name: "quantity", label: "Quantity", type: "number" },
            { name: "unit", label: "Unit" },
            { name: "source", label: "Source / From" },
            { name: "destination", label: "Destination / To" },
            { name: "date", label: "Date", type: "date" },
        ],
        columns: ["reference", "item", "movementType", "quantity", "unit", "source", "destination", "date"],
        statuses: ["Inward", "Issue to Production", "Production Output", "Reservation", "Dispatch", "Adjustment"],
    },

    "stock-adjustments": {
        title: "Stock Adjustments",
        description: "Record approved stock corrections and reasons.",
        storageKey: "industrial_admin_stock_adjustments",
        fields: [
            { name: "reference", label: "Adjustment Reference", required: true },
            { name: "item", label: "Item" },
            { name: "category", label: "Stock Category" },
            { name: "previousQuantity", label: "Previous Quantity", type: "number" },
            { name: "adjustedQuantity", label: "Adjusted Quantity", type: "number" },
            { name: "reason", label: "Reason", type: "textarea" },
            { name: "date", label: "Adjustment Date", type: "date" },
            { name: "status", label: "Approval", type: "select", options: ["Pending", "Approved", "Rejected"] },
        ],
        columns: ["reference", "item", "category", "previousQuantity", "adjustedQuantity", "reason", "date", "status"],
        statuses: ["Pending", "Approved", "Rejected"],
    },

    production: {
        title: "Production Dashboard",
        description: "Monitor production orders and manufacturing progress.",
        storageKey: "industrial_admin_production",
        fields: [
            { name: "reference", label: "Production Reference", required: true },
            { name: "product", label: "Product", required: true },
            { name: "plannedQuantity", label: "Planned Quantity", type: "number" },
            { name: "completedQuantity", label: "Completed Quantity", type: "number" },
            { name: "startDate", label: "Start Date", type: "date" },
            { name: "expectedDate", label: "Expected Completion", type: "date" },
            { name: "stage", label: "Current Stage" },
            { name: "status", label: "Status", type: "select", options: ["Planned", "In Progress", "On Hold", "Quality Inspection", "Completed", "Cancelled"] },
        ],
        columns: ["reference", "product", "plannedQuantity", "completedQuantity", "startDate", "expectedDate", "stage", "status"],
        statuses: ["Planned", "In Progress", "On Hold", "Quality Inspection", "Completed", "Cancelled"],
    },

    "production-planning": {
        title: "Production Planning",
        description: "Plan production schedules and expected output.",
        storageKey: "industrial_admin_production_planning",
        fields: [
            { name: "reference", label: "Plan Reference", required: true },
            { name: "product", label: "Product" },
            { name: "quantity", label: "Target Quantity", type: "number" },
            { name: "priority", label: "Priority", type: "select", options: ["Low", "Normal", "High", "Urgent"] },
            { name: "startDate", label: "Planned Start", type: "date" },
            { name: "endDate", label: "Planned Completion", type: "date" },
            { name: "assignedTeam", label: "Assigned Team" },
            { name: "status", label: "Status", type: "select", options: ["Draft", "Scheduled", "In Progress", "Completed", "On Hold"] },
        ],
        columns: ["reference", "product", "quantity", "priority", "startDate", "endDate", "assignedTeam", "status"],
        statuses: ["Draft", "Scheduled", "In Progress", "Completed", "On Hold"],
    },

    "production-orders": {
        title: "Production Orders",
        description: "Manage production work orders.",
        storageKey: "industrial_admin_production_orders",
        fields: [
            { name: "reference", label: "Production Order", required: true },
            { name: "salesOrder", label: "Customer Order Reference" },
            { name: "product", label: "Product" },
            { name: "quantity", label: "Production Quantity", type: "number" },
            { name: "startDate", label: "Start Date", type: "date" },
            { name: "dueDate", label: "Due Date", type: "date" },
            { name: "stage", label: "Production Stage" },
            { name: "status", label: "Status", type: "select", options: ["Planned", "Released", "In Progress", "Completed", "On Hold"] },
        ],
        columns: ["reference", "salesOrder", "product", "quantity", "startDate", "dueDate", "stage", "status"],
        statuses: ["Planned", "Released", "In Progress", "Completed", "On Hold"],
    },

    bom: {
        title: "Bill of Materials (BOM)",
        description: "Define the raw materials required for each product.",
        storageKey: "industrial_admin_bom",
        fields: [
            { name: "code", label: "BOM Code", required: true },
            { name: "product", label: "Finished Product", required: true },
            { name: "material", label: "Required Material" },
            { name: "quantityPerUnit", label: "Quantity Per Unit", type: "number" },
            { name: "unit", label: "Unit" },
            { name: "wastagePercent", label: "Wastage %", type: "number" },
            { name: "version", label: "Version" },
            { name: "status", label: "Status", type: "select", options: ["Draft", "Active", "Archived"] },
        ],
        columns: ["code", "product", "material", "quantityPerUnit", "unit", "wastagePercent", "version", "status"],
        statuses: ["Draft", "Active", "Archived"],
    },

    "material-consumption": {
        title: "Material Consumption",
        description: "Record raw material issued and consumed in production.",
        storageKey: "industrial_admin_material_consumption",
        fields: [
            { name: "reference", label: "Consumption Reference", required: true },
            { name: "productionOrder", label: "Production Order" },
            { name: "material", label: "Material" },
            { name: "plannedQuantity", label: "Planned Quantity", type: "number" },
            { name: "actualQuantity", label: "Actual Consumption", type: "number" },
            { name: "unit", label: "Unit" },
            { name: "date", label: "Consumption Date", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Pending", "Issued", "Consumed", "Reversed"] },
        ],
        columns: ["reference", "productionOrder", "material", "plannedQuantity", "actualQuantity", "unit", "date", "status"],
        statuses: ["Pending", "Issued", "Consumed", "Reversed"],
    },

    quality: {
        title: "Quality Inspection",
        description: "Record inspection results and quality decisions.",
        storageKey: "industrial_admin_quality",
        fields: [
            { name: "reference", label: "Inspection Reference", required: true },
            { name: "productionOrder", label: "Production Order" },
            { name: "product", label: "Product" },
            { name: "inspectedQuantity", label: "Inspected Quantity", type: "number" },
            { name: "acceptedQuantity", label: "Accepted Quantity", type: "number" },
            { name: "rejectedQuantity", label: "Rejected Quantity", type: "number" },
            { name: "inspectionDate", label: "Inspection Date", type: "date" },
            { name: "remarks", label: "Inspection Remarks", type: "textarea" },
            { name: "status", label: "Result", type: "select", options: ["Pending", "Passed", "Partially Passed", "Failed"] },
        ],
        columns: ["reference", "productionOrder", "product", "inspectedQuantity", "acceptedQuantity", "rejectedQuantity", "inspectionDate", "status"],
        statuses: ["Pending", "Passed", "Partially Passed", "Failed"],
    },

    wastage: {
        title: "Wastage & Rejection",
        description: "Track production wastage and rejected quantities.",
        storageKey: "industrial_admin_wastage",
        fields: [
            { name: "reference", label: "Wastage Reference", required: true },
            { name: "productionOrder", label: "Production Order" },
            { name: "material", label: "Material / Product" },
            { name: "quantity", label: "Wastage Quantity", type: "number" },
            { name: "unit", label: "Unit" },
            { name: "reason", label: "Reason", type: "textarea" },
            { name: "date", label: "Date", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Recorded", "Reviewed", "Approved"] },
        ],
        columns: ["reference", "productionOrder", "material", "quantity", "unit", "reason", "date", "status"],
        statuses: ["Recorded", "Reviewed", "Approved"],
    },

    packing: {
        title: "Packing Management",
        description: "Manage product packing and readiness for dispatch.",
        storageKey: "industrial_admin_packing",
        fields: [
            { name: "reference", label: "Packing Reference", required: true },
            { name: "orderReference", label: "Customer Order" },
            { name: "product", label: "Product" },
            { name: "quantity", label: "Quantity", type: "number" },
            { name: "packageCount", label: "Number of Packages", type: "number" },
            { name: "packingDate", label: "Packing Date", type: "date" },
            { name: "packedBy", label: "Packed By" },
            { name: "status", label: "Status", type: "select", options: ["Pending", "In Progress", "Packed", "Ready for Dispatch"] },
        ],
        columns: ["reference", "orderReference", "product", "quantity", "packageCount", "packingDate", "packedBy", "status"],
        statuses: ["Pending", "In Progress", "Packed", "Ready for Dispatch"],
    },

    dispatch: {
        title: "Dispatch Orders",
        description: "Manage outgoing shipments and dispatch details.",
        storageKey: "industrial_admin_dispatch",
        fields: [
            { name: "reference", label: "Dispatch Reference", required: true },
            { name: "orderReference", label: "Customer Order Reference" },
            { name: "customerName", label: "Customer" },
            { name: "product", label: "Product" },
            { name: "quantity", label: "Quantity", type: "number" },
            { name: "dispatchDate", label: "Dispatch Date", type: "date" },
            { name: "transporter", label: "Transporter" },
            { name: "trackingReference", label: "Tracking Reference" },
            { name: "status", label: "Status", type: "select", options: ["Pending", "Packed", "Dispatched", "In Transit", "Delivered"] },
        ],
        columns: ["reference", "orderReference", "customerName", "product", "quantity", "dispatchDate", "transporter", "trackingReference", "status"],
        statuses: ["Pending", "Packed", "Dispatched", "In Transit", "Delivered"],
    },

    "delivery-challans": {
        title: "Delivery Challans",
        description: "Prepare demo delivery challan records.",
        storageKey: "industrial_admin_delivery_challans",
        fields: [
            { name: "reference", label: "Challan Number", required: true },
            { name: "dispatchReference", label: "Dispatch Reference" },
            { name: "orderReference", label: "Order Reference" },
            { name: "customerName", label: "Customer" },
            { name: "vehicleNumber", label: "Vehicle Number" },
            { name: "challanDate", label: "Challan Date", type: "date" },
            { name: "quantity", label: "Quantity", type: "number" },
            { name: "status", label: "Status", type: "select", options: ["Draft", "Issued", "Delivered"] },
        ],
        columns: ["reference", "dispatchReference", "orderReference", "customerName", "vehicleNumber", "challanDate", "quantity", "status"],
        statuses: ["Draft", "Issued", "Delivered"],
    },

    transporters: {
        title: "Transporter Management",
        description: "Maintain transporter and shipment contact details.",
        storageKey: "industrial_admin_transporters",
        fields: [
            { name: "name", label: "Transporter Name", required: true },
            { name: "contactPerson", label: "Contact Person" },
            { name: "phone", label: "Phone" },
            { name: "email", label: "Email", type: "email" },
            { name: "vehicleNumber", label: "Vehicle Number" },
            { name: "serviceArea", label: "Service Area" },
            { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"] },
        ],
        columns: ["name", "contactPerson", "phone", "email", "vehicleNumber", "serviceArea", "status"],
        statuses: ["Active", "Inactive"],
    },

    "delivery-history": {
        title: "Delivery History",
        description: "Review customer delivery records and delivery status.",
        storageKey: "industrial_admin_delivery_history",
        fields: [
            { name: "reference", label: "Delivery Reference", required: true },
            { name: "orderReference", label: "Order Reference" },
            { name: "customerName", label: "Customer" },
            { name: "dispatchReference", label: "Dispatch Reference" },
            { name: "deliveryDate", label: "Delivery Date", type: "date" },
            { name: "receivedBy", label: "Received By" },
            { name: "remarks", label: "Remarks", type: "textarea" },
            { name: "status", label: "Delivery Status", type: "select", options: ["Pending", "In Transit", "Out for Delivery", "Delivered", "Failed"] },
        ],
        columns: ["reference", "orderReference", "customerName", "dispatchReference", "deliveryDate", "receivedBy", "status"],
        statuses: ["Pending", "In Transit", "Out for Delivery", "Delivered", "Failed"],
    },

    sales: {
        title: "Sales History",
        description: "Review completed and ongoing customer sales.",
        storageKey: "industrial_admin_sales_history",
        fields: [
            { name: "reference", label: "Sales Reference", required: true },
            { name: "customerName", label: "Customer" },
            { name: "orderReference", label: "Order Reference" },
            { name: "product", label: "Product" },
            { name: "quantity", label: "Quantity", type: "number" },
            { name: "amount", label: "Sales Amount", type: "number" },
            { name: "date", label: "Sales Date", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Open", "Completed", "Cancelled"] },
        ],
        columns: ["reference", "customerName", "orderReference", "product", "quantity", "amount", "date", "status"],
        statuses: ["Open", "Completed", "Cancelled"],
    },


    products: {
        title: "Product Catalogue",
        description: "Manage manufactured products and product specifications.",
        storageKey: "industrial_admin_products",
        fields: [
            { name: "name", label: "Product Name", required: true },
            { name: "code", label: "Product Code", required: true },
            { name: "category", label: "Category" },
            { name: "description", label: "Description", type: "textarea" },
            { name: "unit", label: "Unit" },
            { name: "price", label: "Indicative Price", type: "number" },
            { name: "status", label: "Status", type: "select", options: ["Active", "Inactive", "Draft"] },
        ],
        columns: ["name", "code", "category", "unit", "price", "status"],
        statuses: ["Active", "Inactive", "Draft"],
    },

    categories: {
        title: "Product Categories",
        description: "Organise products into manufacturing categories.",
        storageKey: "industrial_admin_categories",
        fields: [
            { name: "name", label: "Category Name", required: true },
            { name: "code", label: "Category Code" },
            { name: "description", label: "Description", type: "textarea" },
            { name: "status", label: "Status", type: "select", options: ["Active", "Inactive"] },
        ],
        columns: ["name", "code", "description", "status"],
        statuses: ["Active", "Inactive"],
    },

    content: {
        title: "Website Content Management",
        description: "Manage demo website page content and announcements.",
        storageKey: "industrial_admin_content",
        fields: [
            { name: "title", label: "Content Title", required: true },
            { name: "page", label: "Website Page" },
            { name: "section", label: "Section" },
            { name: "content", label: "Content", type: "textarea" },
            { name: "updatedDate", label: "Updated Date", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Published", "Draft", "Archived"] },
        ],
        columns: ["title", "page", "section", "updatedDate", "status"],
        statuses: ["Published", "Draft", "Archived"],
    },

    reports: {
        title: "Business Reports & Analytics",
        description: "Maintain report records for sales, procurement, inventory and production.",
        storageKey: "industrial_admin_reports",
        fields: [
            { name: "reference", label: "Report Reference", required: true },
            { name: "reportName", label: "Report Name", required: true },
            { name: "reportType", label: "Report Type", type: "select", options: ["Stock", "Raw Material Consumption", "Production", "Finished Goods", "Purchase", "Sales", "Order Delivery", "Wastage"] },
            { name: "periodFrom", label: "Period From", type: "date" },
            { name: "periodTo", label: "Period To", type: "date" },
            { name: "generatedBy", label: "Generated By" },
            { name: "generatedDate", label: "Generated Date", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Generated", "Pending", "Archived"] },
        ],
        columns: ["reference", "reportName", "reportType", "periodFrom", "periodTo", "generatedBy", "generatedDate", "status"],
        statuses: ["Generated", "Pending", "Archived"],
    },


    notifications: {
        title: "Notifications",
        description: "Manage internal admin notifications.",
        storageKey: "industrial_admin_notifications",
        fields: [
            { name: "title", label: "Notification Title", required: true },
            { name: "message", label: "Message", type: "textarea" },
            { name: "type", label: "Type", type: "select", options: ["Info", "Success", "Warning", "Alert"] },
            { name: "date", label: "Date", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Unread", "Read"] },
        ],
        columns: ["title", "message", "type", "date", "status"],
        statuses: ["Unread", "Read"],
    },

    activity: {
        title: "Activity Logs",
        description: "Audit-style history of demo CRM activities.",
        storageKey: "industrial_admin_activity_logs",
        fields: [
            { name: "activity", label: "Activity", required: true },
            { name: "module", label: "Module" },
            { name: "performedBy", label: "Performed By" },
            { name: "date", label: "Date", type: "date" },
            { name: "status", label: "Status", type: "select", options: ["Success", "Pending", "Failed"] },
        ],
        columns: ["activity", "module", "performedBy", "date", "status"],
        statuses: ["Success", "Pending", "Failed"],
    },

    profile: {
        title: "Admin Profile",
        description: "Manage demo administrator profile information.",
        storageKey: "industrial_admin_profile",
        fields: [
            { name: "name", label: "Full Name", required: true },
            { name: "email", label: "Email", type: "email", required: true },
            { name: "phone", label: "Phone" },
            { name: "designation", label: "Designation" },
            { name: "department", label: "Department" },
        ],
        columns: ["name", "email", "phone", "designation", "department"],
        statuses: [],
    },

    settings: {
        title: "System Settings",
        description: "Configure demo company and platform preferences.",
        storageKey: "industrial_admin_settings",
        fields: [
            { name: "companyName", label: "Company Name", required: true },
            { name: "email", label: "Business Email", type: "email" },
            { name: "phone", label: "Business Phone" },
            { name: "address", label: "Business Address", type: "textarea" },
            { name: "currency", label: "Currency" },
            { name: "timezone", label: "Timezone" },
        ],
        columns: ["companyName", "email", "phone", "currency", "timezone"],
        statuses: [],
    },
};

const createId = () =>
    `erp-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const readRecords = (key: string): ERPRecord[] => {
    try {
        const raw = localStorage.getItem(key);
        const parsed = raw ? JSON.parse(raw) : [];
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
};

const saveRecords = (key: string, rows: ERPRecord[]) => {
    localStorage.setItem(key, JSON.stringify(rows));
};

function syncCustomerPortal(module: string, record: ERPRecord) {
    if (!record.customerEmail) return;

    const email = record.customerEmail.toLowerCase().trim();

    if (module === "quotations") {
        const key = "industrial_customer_quotations";
        const current = readRecords(key);
        const item: ERPRecord = {
            id: record.id,
            reference: record.reference || "",
            enquiryReference: record.enquiryReference || "",
            grandTotal: record.grandTotal || "0",
            validUntil: record.validUntil || "",
            status: record.status || "Sent",
            customerEmail: email,
            customerName: record.customerName || "",
            productName: record.productName || "",
            quantity: record.quantity || "0",
        };
        saveRecords(key, [...current.filter((x) => x.id !== item.id), item]);
    }

    if (module === "orders") {
        const key = "industrial_customer_orders";
        const current = readRecords(key);
        const item: ERPRecord = {
            id: record.id,
            reference: record.reference || "",
            quotationReference: record.quotationReference || "",
            total: record.total || "0",
            expectedDeliveryDate: record.expectedDeliveryDate || "",
            status: record.status || "Confirmed",
            customerEmail: email,
            customerName: record.customerName || "",
            productName: record.productName || "",
            quantity: record.quantity || "0",
        };
        saveRecords(key, [...current.filter((x) => x.id !== item.id), item]);
    }
}

export default function ERPManagementPage({ module }: { module: string }) {
    const config = configs[module];
    const [records, setRecords] = useState<ERPRecord[]>([]);
    const [ready, setReady] = useState(false);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [modal, setModal] = useState(false);
    const [view, setView] = useState(false);
    const [editing, setEditing] = useState<ERPRecord | null>(null);
    const [deleting, setDeleting] = useState<ERPRecord | null>(null);

    useEffect(() => {
        if (!config) return;
        const existing = readRecords(config.storageKey);
        const initial = existing.length ? existing : (config.seed || []);
        setRecords(initial);
        if (!existing.length && initial.length) saveRecords(config.storageKey, initial);
        setReady(true);
    }, [config]);

    const filtered = useMemo(() => records.filter((record) => {
        const matchesSearch = Object.values(record).some((value) =>
            String(value ?? "").toLowerCase().includes(search.toLowerCase())
        );
        const matchesStatus =
            statusFilter === "All" || record.status === statusFilter;
        return matchesSearch && matchesStatus;
    }), [records, search, statusFilter]);

    if (!config) {
        return <div className="rounded-2xl border border-red-500/30 p-6 text-red-400">Module configuration not found: {module}</div>;
    }

    const persist = (next: ERPRecord[]) => {
        setRecords(next);
        saveRecords(config.storageKey, next);
    };

    const emptyValues = Object.fromEntries(
        config.fields.map((field) => [field.name, ""])
    ) as Record<string, string>;

    const validationSchema = Yup.object(
        Object.fromEntries(config.fields.filter((field) => field.required).map((field) => [
            field.name,
            Yup.string().required(`${field.label} is required`),
        ]))
    );

    const openCreate = () => {
        setEditing(null);
        setView(false);
        setModal(true);
    };

    const openEdit = (record: ERPRecord) => {
        setEditing(record);
        setView(false);
        setModal(true);
    };

    const openView = (record: ERPRecord) => {
        setEditing(record);
        setView(true);
        setModal(true);
    };

    const exportCSV = () => {
        const rows = [
            config.columns,
            ...filtered.map((record) => config.columns.map((column) => record[column] || "")),
        ];
        const csv = rows.map((row) =>
            row.map((value) => `"${String(value).replace(/"/g, '""')}"`).join(",")
        ).join("\n");
        const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8;" }));
        const anchor = document.createElement("a");
        anchor.href = url;
        anchor.download = `${module}-records.csv`;
        anchor.click();
        URL.revokeObjectURL(url);
        toast.success("CSV exported");
    };

    const submitRecord = (values: Record<string, string>) => {
        const record = { ...values, id: editing?.id || createId() } as ERPRecord;
        const next = editing
            ? records.map((item) => item.id === editing.id ? record : item)
            : [record, ...records];

        persist(next);
        syncCustomerPortal(module, record);
        setModal(false);
        toast.success(editing ? "Record updated" : "Record created");
    };

    const confirmDelete = () => {
        if (!deleting) return;
        persist(records.filter((record) => record.id !== deleting.id));
        setDeleting(null);
        toast.success("Record deleted");
    };

    const stats = [
        { label: "Total Records", value: records.length, icon: ClipboardList },
        { label: "Filtered Results", value: filtered.length, icon: Search },
        { label: "Completed / Active", value: records.filter((x) => ["Completed", "Approved", "Active", "Delivered", "Accepted"].includes(x.status || "")).length, icon: Package },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="mb-2 flex items-center gap-2 text-sm text-[#E58A32]">
                        <FileText size={16} /> Admin / ERP Management
                    </div>
                    <h1 className="text-2xl font-bold text-white sm:text-3xl">{config.title}</h1>
                    <p className="mt-1 text-sm text-slate-400">{config.description}</p>
                </div>
                <button onClick={openCreate} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E58A32] px-5 py-3 font-semibold text-[#111C2B] hover:brightness-110">
                    <Plus size={18} /> Add New
                </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                {stats.map((stat) => (
                    <div key={stat.label} className="rounded-2xl border border-[#354354] bg-[#1A2737] p-5">
                        <div className="flex items-center justify-between text-sm text-slate-400">
                            {stat.label}<stat.icon size={19} className="text-[#E58A32]" />
                        </div>
                        <div className="mt-3 text-3xl font-bold text-white">{stat.value}</div>
                    </div>
                ))}
            </div>

            <div className="rounded-2xl border border-[#354354] bg-[#1A2737] p-4 sm:p-5">
                <div className="mb-5 flex flex-col gap-3 lg:flex-row">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search records..." className="w-full rounded-xl border border-[#354354] bg-[#111C2B] py-3 pl-10 pr-4 text-sm text-white outline-none focus:border-[#E58A32]" />
                    </div>
                    {config.statuses.length > 0 && (
                        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="rounded-xl border border-[#354354] bg-[#111C2B] px-4 py-3 text-sm text-white outline-none">
                            <option value="All">All Statuses</option>
                            {config.statuses.map((status) => <option key={status}>{status}</option>)}
                        </select>
                    )}
                    <button onClick={exportCSV} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#354354] px-4 py-3 text-sm text-slate-200 hover:bg-[#283747]">
                        <Download size={17} /> Export CSV
                    </button>
                    <button onClick={() => { setSearch(""); setStatusFilter("All"); }} className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#354354] px-4 py-3 text-sm text-slate-200 hover:bg-[#283747]">
                        <RefreshCw size={16} /> Reset
                    </button>
                </div>

                {!ready ? (
                    <div className="py-16 text-center text-slate-400">Loading records...</div>
                ) : filtered.length === 0 ? (
                    <div className="py-16 text-center">
                        <Package size={36} className="mx-auto mb-3 text-slate-500" />
                        <h3 className="font-semibold text-white">No records found</h3>
                        <p className="mt-1 text-sm text-slate-400">Add a record or change your search filters.</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[850px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-[#354354] text-xs uppercase tracking-wider text-slate-400">
                                    {config.columns.map((column) => (
                                        <th key={column} className="px-3 py-4 font-semibold">{column.replace(/([A-Z])/g, " $1")}</th>
                                    ))}
                                    <th className="px-3 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map((record) => (
                                    <tr key={record.id} className="border-b border-[#354354]/70 text-slate-200 hover:bg-[#283747]/40">
                                        {config.columns.map((column) => (
                                            <td key={column} className="max-w-[230px] truncate px-3 py-4">
                                                {column === "status" ? (
                                                    <span className="rounded-full bg-[#E58A32]/15 px-3 py-1 text-xs font-medium text-[#F1B56F]">{record[column] || "—"}</span>
                                                ) : record[column] || "—"}
                                            </td>
                                        ))}
                                        <td className="px-3 py-4">
                                            <div className="flex justify-end gap-2">
                                                <button title="View" onClick={() => openView(record)} className="rounded-lg p-2 text-slate-400 hover:bg-[#354354] hover:text-white"><Eye size={16} /></button>
                                                <button title="Edit" onClick={() => openEdit(record)} className="rounded-lg p-2 text-[#E58A32] hover:bg-[#354354]"><Pencil size={16} /></button>
                                                <button title="Delete" onClick={() => setDeleting(record)} className="rounded-lg p-2 text-red-400 hover:bg-red-500/10"><Trash2 size={16} /></button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {modal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/70 p-4">
                    <div className="my-auto max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#354354] bg-[#1A2737] shadow-2xl">
                        <div className="sticky top-0 flex items-center justify-between border-b border-[#354354] bg-[#1A2737] p-5">
                            <h2 className="text-lg font-bold text-white">{view ? "Record Details" : editing ? "Edit Record" : "Create Record"}</h2>
                            <button onClick={() => setModal(false)} className="rounded-lg p-2 text-slate-400 hover:bg-[#354354]"><X size={20} /></button>
                        </div>
                        {view && editing ? (
                            <div className="grid gap-4 p-5 sm:grid-cols-2">
                                {config.fields.map((field) => (
                                    <div key={field.name} className="rounded-xl border border-[#354354] bg-[#111C2B] p-4">
                                        <div className="text-xs text-slate-400">{field.label}</div>
                                        <div className="mt-1 break-words text-sm text-white">{editing[field.name] || "—"}</div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <Formik
                                enableReinitialize
                                initialValues={editing ? { ...emptyValues, ...editing } : emptyValues}
                                validationSchema={validationSchema}
                                onSubmit={submitRecord}
                            >
                                {({ isSubmitting }) => (
                                    <Form className="grid gap-4 p-5 sm:grid-cols-2">
                                        {config.fields.map((field) => (
                                            <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                                                <label className="mb-2 block text-sm font-medium text-slate-300">{field.label}{field.required ? " *" : ""}</label>
                                                {field.type === "textarea" ? (
                                                    <Field as="textarea" name={field.name} rows={3} className="w-full rounded-xl border border-[#354354] bg-[#111C2B] px-4 py-3 text-sm text-white outline-none focus:border-[#E58A32]" />
                                                ) : field.type === "select" ? (
                                                    <Field as="select" name={field.name} className="w-full rounded-xl border border-[#354354] bg-[#111C2B] px-4 py-3 text-sm text-white outline-none focus:border-[#E58A32]">
                                                        <option value="">Select {field.label}</option>
                                                        {(field.options || []).map((option) => <option key={option}>{option}</option>)}
                                                    </Field>
                                                ) : (
                                                    <Field name={field.name} type={field.type || "text"} min={field.type === "number" ? "0" : undefined} className="w-full rounded-xl border border-[#354354] bg-[#111C2B] px-4 py-3 text-sm text-white outline-none focus:border-[#E58A32]" />
                                                )}
                                                <ErrorMessage name={field.name} component="div" className="mt-1 text-xs text-red-400" />
                                            </div>
                                        ))}
                                        <div className="flex justify-end gap-3 border-t border-[#354354] pt-4 sm:col-span-2">
                                            <button type="button" onClick={() => setModal(false)} className="rounded-xl border border-[#354354] px-5 py-2.5 text-sm text-slate-300">Cancel</button>
                                            <button type="submit" disabled={isSubmitting} className="rounded-xl bg-[#E58A32] px-5 py-2.5 text-sm font-semibold text-[#111C2B] disabled:opacity-50">{editing ? "Save Changes" : "Create Record"}</button>
                                        </div>
                                    </Form>
                                )}
                            </Formik>
                        )}
                    </div>
                </div>
            )}

            {deleting && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/70 p-4">
                    <div className="w-full max-w-md rounded-2xl border border-[#354354] bg-[#1A2737] p-6">
                        <h3 className="text-lg font-bold text-white">Delete this record?</h3>
                        <p className="mt-2 text-sm text-slate-400">This action will remove this demo record from LocalStorage.</p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button onClick={() => setDeleting(null)} className="rounded-xl border border-[#354354] px-4 py-2 text-sm text-slate-300">Cancel</button>
                            <button onClick={confirmDelete} className="rounded-xl bg-red-500 px-4 py-2 text-sm font-semibold text-white">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
