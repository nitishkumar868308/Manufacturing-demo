
"use client";

import { useEffect } from "react";
import { initializeDemoData } from "@/lib/storage/initialize";

export default function DataInitializer() {
    useEffect(() => {
        initializeDemoData();
    }, []);

    return null;
}
