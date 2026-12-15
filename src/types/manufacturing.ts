
export type StockType = "RAW_MATERIAL" | "WIP" | "FINISHED_GOODS";

export type SupplierStatus = "ACTIVE" | "INACTIVE";
export type PurchaseOrderStatus =
    | "DRAFT"
    | "SENT"
    | "PARTIALLY_RECEIVED"
    | "RECEIVED"
    | "CANCELLED";

export type ProductionStatus =
    | "PLANNED"
    | "MATERIAL_ISSUED"
    | "IN_PROGRESS"
    | "QUALITY_CHECK"
    | "COMPLETED"
    | "CANCELLED";

export type InspectionStatus = "PENDING" | "PASSED" | "FAILED" | "PARTIAL";

export type DispatchStatus =
    | "PENDING"
    | "PACKED"
    | "DISPATCHED"
    | "IN_TRANSIT"
    | "OUT_FOR_DELIVERY"
    | "DELIVERED"
    | "CANCELLED";

export interface Supplier {
    id: string;
    code: string;
    name: string;
    contactPerson: string;
    email: string;
    phone: string;
    address: string;
    gstNumber: string;
    status: SupplierStatus;
    notes: string;
    createdAt: string;
}

export interface RawMaterial {
    id: string;
    code: string;
    name: string;
    category: string;
    description: string;
    unit: string;
    supplierId: string;
    purchasePrice: number;
    currentStock: number;
    reservedStock: number;
    minimumStock: number;
    location: string;
    status: "ACTIVE" | "INACTIVE";
    createdAt: string;
}

export interface PurchaseOrderItem {
    id: string;
    rawMaterialId: string;
    materialName: string;
    quantity: number;
    receivedQuantity: number;
    unit: string;
    unitPrice: number;
    total: number;
}

export interface PurchaseOrder {
    id: string;
    reference: string;
    supplierId: string;
    supplierName: string;
    items: PurchaseOrderItem[];
    subtotal: number;
    tax: number;
    grandTotal: number;
    status: PurchaseOrderStatus;
    orderDate: string;
    expectedDate: string;
    notes: string;
    createdAt: string;
}

export interface GoodsReceiptItem {
    id: string;
    rawMaterialId: string;
    materialName: string;
    orderedQuantity: number;
    receivedQuantity: number;
    acceptedQuantity: number;
    rejectedQuantity: number;
    unit: string;
}

export interface GoodsReceipt {
    id: string;
    reference: string;
    purchaseOrderId: string;
    purchaseOrderReference: string;
    supplierId: string;
    supplierName: string;
    items: GoodsReceiptItem[];
    receivedDate: string;
    receivedBy: string;
    notes: string;
    createdAt: string;
}

export interface BOMItem {
    id: string;
    rawMaterialId: string;
    materialName: string;
    quantity: number;
    unit: string;
    wastagePercent: number;
}

export interface BillOfMaterial {
    id: string;
    reference: string;
    productId: string;
    productName: string;
    productCode: string;
    items: BOMItem[];
    outputQuantity: number;
    estimatedProductionCost: number;
    version: number;
    status: "ACTIVE" | "INACTIVE";
    createdAt: string;
}

export interface ProductionOrder {
    id: string;
    reference: string;
    productId: string;
    productName: string;
    productCode: string;
    bomId: string;
    plannedQuantity: number;
    producedQuantity: number;
    rejectedQuantity: number;
    startDate: string;
    expectedCompletionDate: string;
    actualCompletionDate: string | null;
    status: ProductionStatus;
    priority: "LOW" | "MEDIUM" | "HIGH" | "URGENT";
    assignedTo: string;
    notes: string;
    createdAt: string;
}

export interface MaterialConsumption {
    id: string;
    reference: string;
    productionOrderId: string;
    productionOrderReference: string;
    rawMaterialId: string;
    materialName: string;
    plannedQuantity: number;
    consumedQuantity: number;
    unit: string;
    consumedAt: string;
    notes: string;
}

export interface StockMovement {
    id: string;
    reference: string;
    stockType: StockType;
    itemId: string;
    itemName: string;
    movementType:
    | "PURCHASE_RECEIPT"
    | "PRODUCTION_ISSUE"
    | "PRODUCTION_OUTPUT"
    | "QUALITY_REJECTION"
    | "ORDER_RESERVATION"
    | "ORDER_RELEASE"
    | "DISPATCH"
    | "STOCK_ADJUSTMENT"
    | "TRANSFER";
    quantity: number;
    direction: "IN" | "OUT";
    fromLocation: string;
    toLocation: string;
    sourceReference: string;
    notes: string;
    createdAt: string;
    createdBy: string;
}

export interface QualityInspection {
    id: string;
    reference: string;
    productionOrderId: string;
    productionOrderReference: string;
    productId: string;
    productName: string;
    inspectedQuantity: number;
    passedQuantity: number;
    rejectedQuantity: number;
    status: InspectionStatus;
    inspectionDate: string;
    inspector: string;
    remarks: string;
    createdAt: string;
}

export interface DispatchItem {
    id: string;
    productId: string;
    productName: string;
    quantity: number;
    unit: string;
}

export interface Dispatch {
    id: string;
    reference: string;
    orderId: string;
    orderReference: string;
    customerId: string;
    customerName: string;
    items: DispatchItem[];
    status: DispatchStatus;
    transporter: string;
    trackingNumber: string;
    vehicleNumber: string;
    dispatchDate: string | null;
    expectedDeliveryDate: string | null;
    deliveredDate: string | null;
    deliveryAddress: string;
    notes: string;
    createdAt: string;
}

export interface DeliveryEvent {
    id: string;
    dispatchId: string;
    status: DispatchStatus;
    description: string;
    location: string;
    eventDate: string;
    createdAt: string;
}


export interface StockBalance {
  id: string;
  itemId: string;
  itemCode: string;
  itemName: string;
  stockType: StockType;
  quantity: number;
  reservedQuantity: number;
  availableQuantity: number;
  unit: string;
  location: string;
  minimumStock: number;
  updatedAt: string;
}

