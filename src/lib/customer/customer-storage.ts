
import { STORAGE_KEYS } from "@/lib/storage/keys";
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
import {
    demoCustomer,
    customerSeedEnquiries,
    customerSeedQuotations,
    customerSeedOrders,
    customerSeedProduction,
    customerSeedDeliveries,
    customerSeedDocuments,
    customerSeedNotifications,
} from "@/data/customer/customer-seed";

export const CUSTOMER_SESSION_KEY = STORAGE_KEYS.customerSessions;

export function readCustomerStorage<T>(key: string, fallback: T): T {
    if (typeof window === "undefined") return fallback;

    try {
        const value = localStorage.getItem(key);
        return value ? (JSON.parse(value) as T) : fallback;
    } catch {
        return fallback;
    }
}

export function writeCustomerStorage<T>(key: string, value: T) {
    localStorage.setItem(key, JSON.stringify(value));
}

export function initializeCustomerPortal() {
    const records: [string, unknown][] = [
        [STORAGE_KEYS.customerProfiles, [demoCustomer]],
        [STORAGE_KEYS.customerPortalEnquiries, customerSeedEnquiries],
        [STORAGE_KEYS.customerPortalQuotations, customerSeedQuotations],
        [STORAGE_KEYS.customerPortalOrders, customerSeedOrders],
        [STORAGE_KEYS.customerPortalProduction, customerSeedProduction],
        [STORAGE_KEYS.customerPortalDeliveries, customerSeedDeliveries],
        [STORAGE_KEYS.customerPortalDocuments, customerSeedDocuments],
        [STORAGE_KEYS.customerPortalNotifications, customerSeedNotifications],
    ];

    records.forEach(([key, value]) => {
        if (localStorage.getItem(key) === null) {
            localStorage.setItem(key, JSON.stringify(value));
        }
    });
}

export function getCustomerSession(): CustomerAccount | null {
    return readCustomerStorage<CustomerAccount | null>(CUSTOMER_SESSION_KEY, null);
}

export function loginCustomer(email: string, password: string): CustomerAccount | null {
    if (
        email.trim().toLowerCase() === "customer@demo.com" &&
        password === "Customer@123"
    ) {
        const customer = readCustomerStorage<CustomerAccount[]>(
            STORAGE_KEYS.customerProfiles,
            [demoCustomer],
        ).find((item) => item.email.toLowerCase() === email.trim().toLowerCase());

        if (!customer) return null;

        writeCustomerStorage(CUSTOMER_SESSION_KEY, customer);
        return customer;
    }

    return null;
}

export function registerCustomer(
    account: CustomerAccount,
    password: string,
): CustomerAccount {
    if (!password || password.length < 8) {
        throw new Error("Password must contain at least 8 characters.");
    }

    const profiles = readCustomerStorage<CustomerAccount[]>(
        STORAGE_KEYS.customerProfiles,
        [],
    );

    if (profiles.some((item) => item.email.toLowerCase() === account.email.toLowerCase())) {
        throw new Error("An account with this email already exists.");
    }

    const updated = [...profiles, account];
    writeCustomerStorage(STORAGE_KEYS.customerProfiles, updated);
    writeCustomerStorage(CUSTOMER_SESSION_KEY, account);
    return account;
}

export function logoutCustomer() {
    localStorage.removeItem(CUSTOMER_SESSION_KEY);
}

export function getCustomerData() {
    return {
        enquiries: readCustomerStorage<CustomerEnquiry[]>(STORAGE_KEYS.customerPortalEnquiries, []),
        quotations: readCustomerStorage<CustomerQuotation[]>(STORAGE_KEYS.customerPortalQuotations, []),
        orders: readCustomerStorage<CustomerOrder[]>(STORAGE_KEYS.customerPortalOrders, []),
        production: readCustomerStorage<CustomerProduction[]>(STORAGE_KEYS.customerPortalProduction, []),
        deliveries: readCustomerStorage<CustomerDelivery[]>(STORAGE_KEYS.customerPortalDeliveries, []),
        documents: readCustomerStorage<CustomerDocument[]>(STORAGE_KEYS.customerPortalDocuments, []),
        notifications: readCustomerStorage<CustomerNotification[]>(STORAGE_KEYS.customerPortalNotifications, []),
    };
}
