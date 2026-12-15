
"use client";

import { useEffect } from "react";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import {
    seedSuppliers,
    seedRawMaterials,
    seedPurchaseOrders,
    seedGoodsReceipts,
    seedBillsOfMaterial,
    seedProductionOrders,
    seedMaterialConsumptions,
    seedStockBalances,
    seedStockMovements,
    seedQualityInspections,
    seedDispatches,
    seedDeliveryEvents,
} from "@/data/manufacturing-seed";

const manufacturingSeeds = [
    [STORAGE_KEYS.suppliers, seedSuppliers],
    [STORAGE_KEYS.rawMaterials, seedRawMaterials],
    [STORAGE_KEYS.purchaseOrders, seedPurchaseOrders],
    [STORAGE_KEYS.goodsReceipts, seedGoodsReceipts],
    [STORAGE_KEYS.billsOfMaterial, seedBillsOfMaterial],
    [STORAGE_KEYS.productionOrders, seedProductionOrders],
    [STORAGE_KEYS.materialConsumptions, seedMaterialConsumptions],
    [STORAGE_KEYS.stockBalances, seedStockBalances],
    [STORAGE_KEYS.stockMovements, seedStockMovements],
    [STORAGE_KEYS.qualityInspections, seedQualityInspections],
    [STORAGE_KEYS.dispatches, seedDispatches],
    [STORAGE_KEYS.deliveryEvents, seedDeliveryEvents],
] as const;

export default function ManufacturingDataInitializer() {
    useEffect(() => {
        try {
            manufacturingSeeds.forEach(([key, seed]) => {
                if (localStorage.getItem(key) === null) {
                    localStorage.setItem(key, JSON.stringify(seed));
                }
            });
        } catch (error) {
            console.error("Manufacturing demo initialization failed:", error);
        }
    }, []);

    return null;
}
