
"use client";

import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import CustomerSidebar from "@/components/customer/customer-sidebar";
import { getCustomerSession } from "@/lib/customer/customer-storage";
import type { CustomerAccount } from "@/types/customer-portal";

export default function CustomerPortalShell({
    children,
}: {
    children: ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const isPublic = pathname === "/customer/login" || pathname === "/customer/register";

    const [customer, setCustomer] = useState<CustomerAccount | null>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        if (isPublic) {
            setReady(true);
            setCustomer(null);
            return;
        }

        const session = getCustomerSession();

        if (!session) {
            router.replace("/customer/login");
            return;
        }

        setCustomer(session);
        setReady(true);
    }, [pathname, isPublic, router]);

    if (isPublic) return <>{children}</>;

    if (!ready || !customer) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[var(--background)]">
                <div className="text-center">
                    <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-[var(--border)] border-t-[#E58A32]" />
                    <p className="mt-4 text-sm text-[var(--muted)]">Loading customer portal...</p>
                </div>
            </div>
        );
    }

    return (
        <>
            <CustomerSidebar />
            <div className="min-h-screen pt-[70px] lg:ml-[270px] lg:pt-0">
                <header className="hidden h-[76px] items-center justify-between border-b border-[var(--border)] bg-[var(--background)] px-8 lg:flex">
                    <div>
                        <p className="text-xs text-[var(--muted)]">Customer Workspace</p>
                        <p className="mt-1 text-sm font-bold text-[var(--foreground)]">
                            Welcome, {customer.name}
                        </p>
                    </div>
                    <span className="rounded-lg border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs font-semibold text-[var(--muted)]">
                        {customer.company || "Customer Account"}
                    </span>
                </header>
                <main className="mx-auto max-w-[1500px] p-5 sm:p-8">{children}</main>
            </div>
        </>
    );
}
