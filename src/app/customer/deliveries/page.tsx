
"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Circle, Truck } from "lucide-react";
import CustomerPageHeading from "@/components/customer/customer-page-heading";
import CustomerStatus from "@/components/customer/customer-status";
import { STORAGE_KEYS } from "@/lib/storage/keys";
import type { CustomerDelivery } from "@/types/customer-portal";

export default function DeliveriesPage() {
    const [deliveries, setDeliveries] = useState<CustomerDelivery[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEYS.customerPortalDeliveries);
            setDeliveries(raw ? JSON.parse(raw) : []);
        } catch {
            setDeliveries([]);
        } finally {
            setLoading(false);
        }
    }, []);

    return (
        <>
            <CustomerPageHeading
                title="Delivery Tracking"
                description="Track dispatch preparation, transporter information and customer delivery progress."
            />

            {loading ? (
                <div className="h-64 animate-pulse rounded-xl bg-[var(--surface)]" />
            ) : deliveries.length === 0 ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-12 text-center text-sm text-[var(--muted)]">
                    No delivery records available.
                </div>
            ) : (
                <div className="space-y-6">
                    {deliveries.map((delivery) => (
                        <section key={delivery.id} className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
                            <div className="flex flex-col justify-between gap-5 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-start">
                                <div>
                                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
                                        Dispatch reference
                                    </p>
                                    <h2 className="mt-2 text-xl font-bold text-[var(--foreground)]">{delivery.reference}</h2>
                                    <p className="mt-2 text-sm text-[var(--muted)]">Order: {delivery.orderReference}</p>
                                </div>
                                <CustomerStatus status={delivery.status} />
                            </div>

                            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                                {[
                                    ["Transporter", delivery.transporter],
                                    ["Tracking Reference", delivery.trackingNumber],
                                    ["Vehicle Number", delivery.vehicleNumber || "Not assigned"],
                                    ["Expected Delivery", delivery.expectedDeliveryDate],
                                ].map(([label, value]) => (
                                    <div key={label}>
                                        <p className="text-xs text-[var(--muted)]">{label}</p>
                                        <p className="mt-2 break-words text-sm font-semibold text-[var(--foreground)]">{value}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-8 border-t border-[var(--border)] pt-7">
                                <div className="flex items-center gap-3">
                                    <Truck size={20} className="text-[#E58A32]" />
                                    <h3 className="font-bold text-[var(--foreground)]">Delivery timeline</h3>
                                </div>

                                <div className="mt-7 space-y-0">
                                    {delivery.events.map((event, index) => (
                                        <div key={`${delivery.id}-${index}`} className="relative flex gap-4 pb-7 last:pb-0">
                                            {index !== delivery.events.length - 1 && (
                                                <span className={`absolute left-[11px] top-7 h-full w-px ${event.completed ? "bg-[#E58A32]" : "bg-[var(--border)]"}`} />
                                            )}
                                            <span className="relative z-10 mt-0.5">
                                                {event.completed ? (
                                                    <CheckCircle2 size={23} className="text-[#E58A32]" />
                                                ) : (
                                                    <Circle size={23} className="text-[var(--muted)]" />
                                                )}
                                            </span>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex flex-wrap justify-between gap-2">
                                                    <p className={`text-sm font-bold ${event.completed ? "text-[var(--foreground)]" : "text-[var(--muted)]"}`}>
                                                        {event.title}
                                                    </p>
                                                    <span className="text-xs text-[var(--muted)]">{event.date}</span>
                                                </div>
                                                <p className="mt-1 text-sm leading-6 text-[var(--muted)]">{event.description}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="mt-7 rounded-lg bg-[var(--background)] p-4">
                                <p className="text-xs font-bold uppercase tracking-wide text-[var(--muted)]">Delivery address</p>
                                <p className="mt-2 text-sm text-[var(--foreground)]">{delivery.address}</p>
                            </div>
                        </section>
                    ))}
                </div>
            )}
        </>
    );
}
