
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import {
    LayoutDashboard,
    UserRound,
    MessageSquare,
    FileText,
    ShoppingBag,
    Factory,
    Truck,
    FolderOpen,
    Bell,
    LogOut,
    Menu,
    X,
    ChevronRight,
} from "lucide-react";
import ThemeToggle from "@/components/ui/theme-toggle";
import { logoutCustomer } from "@/lib/customer/customer-storage";
import toast from "react-hot-toast";

const links = [
    { label: "Dashboard", href: "/customer/dashboard", icon: LayoutDashboard },
    { label: "My Profile", href: "/customer/profile", icon: UserRound },
    { label: "Enquiries", href: "/customer/enquiries", icon: MessageSquare },
    { label: "Quotations", href: "/customer/quotations", icon: FileText },
    { label: "My Orders", href: "/customer/orders", icon: ShoppingBag },
    { label: "Production", href: "/customer/production", icon: Factory },
    { label: "Deliveries", href: "/customer/deliveries", icon: Truck },
    { label: "Documents", href: "/customer/documents", icon: FolderOpen },
    { label: "Notifications", href: "/customer/notifications", icon: Bell },
];

export default function CustomerSidebar() {
    const pathname = usePathname();
    const router = useRouter();
    const [open, setOpen] = useState(false);

    function handleLogout() {
        logoutCustomer();
        toast.success("Logged out successfully");
        router.replace("/customer/login");
    }

    return (
        <>
            <header className="fixed inset-x-0 top-0 z-40 flex h-[70px] items-center justify-between border-b border-[var(--border)] bg-[var(--background)] px-5 lg:hidden">
                <Link href="/customer/dashboard" className="font-bold tracking-wide text-[var(--foreground)]">
                    CUSTOMER <span className="text-[#E58A32]">PORTAL</span>
                </Link>
                <div className="flex items-center gap-3">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setOpen(!open)}
                        aria-label="Toggle menu"
                        className="rounded-lg border border-[var(--border)] p-2 text-[var(--foreground)]"
                    >
                        {open ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </header>

            {open && (
                <button
                    type="button"
                    aria-label="Close menu overlay"
                    onClick={() => setOpen(false)}
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                />
            )}

            <aside className={`fixed bottom-0 left-0 top-0 z-50 flex w-[270px] flex-col border-r border-[var(--border)] bg-[var(--surface)] transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="flex h-[76px] items-center justify-between border-b border-[var(--border)] px-6">
                    <Link href="/customer/dashboard" className="text-lg font-extrabold tracking-wide text-[var(--foreground)]">
                        CUSTOMER <span className="text-[#E58A32]">PORTAL</span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => setOpen(false)}
                        className="text-[var(--muted)] lg:hidden"
                        aria-label="Close menu"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="border-b border-[var(--border)] p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--muted)]">
                        Workspace
                    </p>
                    <p className="mt-2 text-sm font-bold text-[var(--foreground)]">Customer Account</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">Orders & Manufacturing</p>
                </div>

                <nav className="flex-1 space-y-1 overflow-y-auto p-4">
                    {links.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setOpen(false)}
                                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition ${active
                                        ? "bg-[#E58A32] text-[#111C2B]"
                                        : "text-[var(--muted)] hover:bg-[var(--background)] hover:text-[var(--foreground)]"
                                    }`}
                            >
                                <Icon size={18} />
                                <span className="flex-1">{item.label}</span>
                                {active && <ChevronRight size={16} />}
                            </Link>
                        );
                    })}
                </nav>

                <div className="border-t border-[var(--border)] p-4">
                    <div className="mb-3 flex items-center justify-between px-2">
                        <span className="text-xs text-[var(--muted)]">Appearance</span>
                        <ThemeToggle />
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-red-400 transition hover:bg-red-500/10"
                    >
                        <LogOut size={18} /> Sign Out
                    </button>
                </div>
            </aside>
        </>
    );
}
