
"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminSidebar from "@/components/admin/admin-sidebar";
import AdminHeader from "@/components/admin/admin-header";
import { getAdminSession } from "@/lib/admin/admin-auth";

export default function AdminPortalShell({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const router = useRouter();
    const isLoginPage = pathname === "/admin/login";

    const [ready, setReady] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        const session = getAdminSession();

        if (!isLoginPage && !session) {
            router.replace("/admin/login");
            return;
        }

        if (isLoginPage && session) {
            router.replace("/admin/dashboard");
            return;
        }

        setReady(true);
    }, [isLoginPage, router]);

    if (!ready) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-[var(--background)]">
                <div className="h-9 w-9 animate-spin rounded-full border-4 border-[var(--border)] border-t-[#E58A32]" />
            </div>
        );
    }

    if (isLoginPage) {
        return <>{children}</>;
    }

    return (
        <div className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
            <AdminSidebar
                open={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="min-h-screen lg:pl-[280px]">
                <AdminHeader onMenuClick={() => setSidebarOpen(true)} />
                <main className="mx-auto w-full max-w-[1800px] p-4 md:p-7">
                    {children}
                </main>
            </div>
        </div>
    );
}
