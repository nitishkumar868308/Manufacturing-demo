
"use client";

import { useEffect, useState } from "react";
import type {
    CustomerEnquiry,
    CustomerQuotation,
    CustomerOrder,
    CustomerProduction,
    CustomerDelivery,
    CustomerDocument,
    CustomerNotification,
} from "@/types/customer-portal";
import Link from "next/link";
import {
    FileText,
    ShoppingBag,
    Factory,
    Truck,
    ArrowUpRight,
    Clock3,
} from "lucide-react";
import CustomerPageHeading from "@/components/customer/customer-page-heading";
import CustomerStatus from "@/components/customer/customer-status";
import { getCustomerData } from "@/lib/customer/customer-storage";

type DashboardData = {
    enquiries: CustomerEnquiry[];
    quotations: CustomerQuotation[];
    orders: CustomerOrder[];
    production: CustomerProduction[];
    deliveries: CustomerDelivery[];
    documents: CustomerDocument[];
    notifications: CustomerNotification[];
};

const emptyData: DashboardData = {
    enquiries: [],
    quotations: [],
    orders: [],
    production: [],
    deliveries: [],
    documents: [],
    notifications: [],
};

export default function CustomerDashboardPage() {
    const [data, setData] = useState<DashboardData>(emptyData);

    useEffect(() => {
        setData(getCustomerData());
    }, []);

    const stats = [
        {
            label: "Enquiries",
            value: data.enquiries.length,
            icon: FileText,
            href: "/customer/enquiries",
        },
        {
            label: "Quotations",
            value: data.quotations.length,
            icon: FileText,
            href: "/customer/quotations",
        },
        {
            label: "Orders",
            value: data.orders.length,
            icon: ShoppingBag,
            href: "/customer/orders",
        },
        {
            label: "Deliveries",
            value: data.deliveries.length,
            icon: Truck,
            href: "/customer/deliveries",
        },
    ];

    return (
        <>
            <CustomerPageHeading
                title="Dashboard"
                description="Overview of your enquiries, quotations, orders and deliveries."
            />

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                    const Icon = stat.icon;
                    return (
                        <Link
                            href={stat.href}
                            key={stat.label}
                            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:-translate-y-1 hover:border-[#E58A32]/60"
                        >
                            <div className="flex items-center justify-between">
                                <span className="rounded-lg bg-[#E58A32]/10 p-3 text-[#E58A32]">
                                    <Icon size={21} />
                                </span>
                                <ArrowUpRight size={17} className="text-[var(--muted)]" />
                            </div>
                            <p className="mt-6 text-3xl font-bold text-[var(--foreground)]">{stat.value}</p>
                            <p className="mt-2 text-sm text-[var(--muted)]">{stat.label}</p>
                        </Link>
                    );
                })}
            </div>

            <div className="mt-8 grid gap-7 xl:grid-cols-[1.4fr_0.8fr]">
                <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <h2 className="text-lg font-bold text-[var(--foreground)]">Recent orders</h2>
                            <p className="mt-1 text-xs text-[var(--muted)]">Your latest customer orders</p>
                        </div>
                        <Link href="/customer/orders" className="text-xs font-bold text-[#E58A32]">View all</Link>
                    </div>

                    <div className="mt-6 space-y-4">
                        {data.orders.length === 0 ? (
                            <p className="py-8 text-center text-sm text-[var(--muted)]">No orders yet.</p>
                        ) : data.orders.map((order) => (
                            <div key={order.id} className="flex flex-col justify-between gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center">
                                <div>
                                    <p className="font-bold text-[var(--foreground)]">{order.reference}</p>
                                    <p className="mt-1 text-xs text-[var(--muted)]">
                                        {order.items.map((item) => `${item.productName} × ${item.quantity}`).join(", ")}
                                    </p>
                                </div>
                                <CustomerStatus status={order.status} />
                            </div>
                        ))}
                    </div>
                </section>

                <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                    <h2 className="text-lg font-bold text-[var(--foreground)]">Production progress</h2>
                    <p className="mt-1 text-xs text-[var(--muted)]">Latest manufacturing updates</p>

                    <div className="mt-6 space-y-6">
                        {data.production.length === 0 ? (
                            <p className="py-8 text-center text-sm text-[var(--muted)]">No active production.</p>
                        ) : data.production.map((production) => (
                            <div key={production.id}>
                                <div className="flex items-center justify-between gap-3">
                                    <p className="text-sm font-bold text-[var(--foreground)]">{production.productName}</p>
                                    <span className="text-sm font-bold text-[#E58A32]">{production.progress}%</span>
                                </div>
                                <div className="mt-3 h-2 overflow-hidden rounded-full bg-[var(--background)]">
                                    <div className="h-full rounded-full bg-[#E58A32]" style={{ width: `${Math.min(100, Math.max(0, production.progress))}%` }} />
                                </div>
                                <p className="mt-3 text-xs text-[var(--muted)]">{production.currentStage}</p>
                            </div>
                        ))}
                    </div>
                    <Link href="/customer/production" className="mt-6 inline-flex items-center gap-2 text-xs font-bold text-[#E58A32]">
                        Track production <ArrowUpRight size={15} />
                    </Link>
                </section>
            </div>

            <section className="mt-8 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <div className="flex items-center gap-3">
                    <Clock3 className="text-[#E58A32]" size={20} />
                    <h2 className="text-lg font-bold text-[var(--foreground)]">Recent notifications</h2>
                </div>
                <div className="mt-5 space-y-4">
                    {data.notifications.slice(0, 4).map((notification) => (
                        <div key={notification.id} className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
                            <div>
                                <p className="text-sm font-semibold text-[var(--foreground)]">{notification.title}</p>
                                <p className="mt-1 text-xs leading-6 text-[var(--muted)]">{notification.message}</p>
                            </div>
                            {!notification.read && <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#E58A32]" />}
                        </div>
                    ))}
                </div>
                <Link href="/customer/notifications" className="mt-5 inline-flex text-xs font-bold text-[#E58A32]">
                    View all notifications
                </Link>
            </section>
        </>
    );
}
