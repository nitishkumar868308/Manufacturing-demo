
"use client";

import { useEffect } from "react";
import { initializeCustomerPortal } from "@/lib/customer/customer-storage";

export default function CustomerInitializer() {
    useEffect(() => {
        initializeCustomerPortal();
    }, []);

    return null;
}
