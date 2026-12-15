
"use client";

import type { ReactNode } from "react";
import { ThemeProvider } from "@/context/theme-context";
import { Toaster } from "react-hot-toast";
import DataInitializer from "@/components/shared/data-initializer";
import ManufacturingDataInitializer from "@/lib/storage/manufacturing-initialize";

export default function Providers({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <ThemeProvider>
            <DataInitializer />
            <ManufacturingDataInitializer />

            {children}

            <Toaster
                position="top-right"
                toastOptions={{
                    duration: 3000,
                    style: {
                        background: "#182536",
                        color: "#F1F4F6",
                        border: "1px solid #354354",
                        borderRadius: "8px",
                        fontSize: "13px",
                    },
                }}
            />
        </ThemeProvider>
    );
}
