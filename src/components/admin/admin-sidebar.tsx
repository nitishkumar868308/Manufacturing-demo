
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Factory, X, LogOut, ChevronRight } from "lucide-react";
import { adminNavigation } from "@/data/admin/navigation";
import { logoutAdmin } from "@/lib/admin/admin-auth";
import toast from "react-hot-toast";

type Props = {
    open: boolean;
    onClose: () => void;
};

export default function AdminSidebar({ open, onClose }: Props) {
    const pathname = usePathname();
    const router = useRouter();

    function handleLogout() {
        logoutAdmin();
        toast.success("Logged out successfully");
        router.replace("/admin/login");
    }

    return (
        <>
            {open && (
                <button
                    aria-label="Close sidebar overlay"
                    onClick={onClose}
                    className="fixed inset-0 z-40 bg-black/60 lg:hidden"
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col border-r border-[var(--border)] bg-[#111C2B] text-white transition-transform duration-300 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"
                    }`}
            >
                <div className="flex h-[76px] items-center justify-between border-b border-white/10 px-5">
                    <Link href="/admin/dashboard" className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E58A32] text-[#111C2B]">
                            <Factory size={22} />
                        </div>
                        <div>
                            <p className="text-sm font-bold tracking-wide">INDUSTRIAL</p>
                            <p className="text-[10px] tracking-[0.2em] text-slate-400">
                                ADMINISTRATION
                            </p>
                        </div>
                    </Link>

                    <button onClick={onClose} className="lg:hidden" aria-label="Close">
                        <X size={20} />
                    </button>
                </div>

                <div className="border-b border-white/10 px-5 py-4">
                    <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E58A32] font-bold text-[#111C2B]">
                            SA
                        </div>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">
                                System Administrator
                            </p>
                            <p className="text-xs text-slate-400">Super Admin</p>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
                    {adminNavigation.map((group) => (
                        <section key={group.title}>
                            <p className="mb-2 px-3 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                                {group.title}
                            </p>

                            <div className="space-y-1">
                                {group.items.map((item) => {
                                    const Icon = item.icon;
                                    const active =
                                        pathname === item.href ||
                                        (item.href !== "/admin/dashboard" &&
                                            pathname.startsWith(`${item.href}/`));

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={onClose}
                                            className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] transition ${active
                                                    ? "bg-[#E58A32] font-semibold text-[#111C2B]"
                                                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                                                }`}
                                        >
                                            <Icon size={17} />
                                            <span className="flex-1">{item.label}</span>
                                            {active && <ChevronRight size={15} />}
                                        </Link>
                                    );
                                })}
                            </div>
                        </section>
                    ))}
                </nav>

                <div className="border-t border-white/10 p-3">
                    <button
                        onClick={handleLogout}
                        className="flex w-full items-center gap-3 rounded-lg px-3 py-3 text-sm text-slate-300 transition hover:bg-red-500/10 hover:text-red-300"
                    >
                        <LogOut size={18} />
                        Sign out
                    </button>
                </div>
            </aside>
        </>
    );
}
