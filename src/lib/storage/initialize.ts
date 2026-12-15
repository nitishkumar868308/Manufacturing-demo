
import { STORAGE_KEYS } from "./keys";
import { setStorage } from "./storage";

import {
    seedUsers,
    seedCategories,
    seedProducts,
    seedEnquiries,
    seedQuotations,
    seedOrders,
    seedNotifications,
    seedActivities,
    seedInventory,
    seedCompanySettings,
    seedWebsiteContent,
} from "@/data/seed";

export function initializeDemoData() {
    if (typeof window === "undefined") return;

    if (localStorage.getItem(STORAGE_KEYS.demoInitialized) === "true") {
        return;
    }

    setStorage(STORAGE_KEYS.users, seedUsers);
    setStorage(STORAGE_KEYS.categories, seedCategories);
    setStorage(STORAGE_KEYS.products, seedProducts);
    setStorage(STORAGE_KEYS.enquiries, seedEnquiries);
    setStorage(STORAGE_KEYS.quotations, seedQuotations);
    setStorage(STORAGE_KEYS.orders, seedOrders);
    setStorage(STORAGE_KEYS.notifications, seedNotifications);
    setStorage(STORAGE_KEYS.activities, seedActivities);
    setStorage(STORAGE_KEYS.inventory, seedInventory);
    setStorage(STORAGE_KEYS.companySettings, seedCompanySettings);
    setStorage(STORAGE_KEYS.websiteContent, seedWebsiteContent);

    localStorage.setItem(STORAGE_KEYS.demoInitialized, "true");
}
