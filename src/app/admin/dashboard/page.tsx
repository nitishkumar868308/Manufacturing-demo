
"use client";

import {
    Activity,
    ArrowDownRight,
    ArrowUpRight,
    Boxes,
    Factory,
    IndianRupee,
    PackageCheck,
    ShoppingCart,
    Truck,
    Users,
} from "lucide-react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    BarChart,
    Bar,
} from "recharts";

const monthlyData = [
    { month: "Jan", sales: 320, production: 280 },
    { month: "Feb", sales: 390, production: 330 },
    { month: "Mar", sales: 350, production: 310 },
    { month: "Apr", sales: 460, production: 390 },
    { month: "May", sales: 430, production: 410 },
    { month: "Jun", sales: 520, production: 470 },
    { month: "Jul", sales: 490, production: 450 },
    { month: "Aug", sales: 610, production: 540 },
];

const productionData = [
    { name: "Steel Frames", planned: 500, completed: 420 },
    { name: "Metal Parts", planned: 380, completed: 310 },
    { name: "Machine Parts", planned: 300, completed: 245 },
    { name: "Custom Items", planned: 220, completed: 160 },
];

const orders = [
    { ref: "ORD-2026-1042", customer: "Demo Customer A", product: "Steel Frames", amount: "₹2,45,000", status: "In Production" },
    { ref: "ORD-2026-1041", customer: "Demo Customer B", product: "Metal Components", amount: "₹1,80,000", status: "Confirmed" },
    { ref: "ORD-2026-1040", customer: "Demo Customer C", product: "Machine Parts", amount: "₹3,20,000", status: "Ready to Dispatch" },
    { ref: "ORD-2026-1039", customer: "Demo Customer D", product: "Fabricated Parts", amount: "₹95,000", status: "Delivered" },
];

const stockAlerts = [
    { name: "Mild Steel Sheet", quantity: "120 kg", level: "Low Stock" },
    { name: "Industrial Fasteners", quantity: "85 kg", level: "Reorder Required" },
    { name: "Aluminium Rod", quantity: "240 kg", level: "Monitor" },
];

function MetricCard({
    title,
    value,
    change,
    icon: Icon,
    positive = true,
    subtitle,
}: {
    title: string;
    value: string;
    change: string;
    icon: React.ElementType;
    positive?: boolean;
    subtitle: string;
}) {
    return (
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
            <div className="flex items-start justify-between gap-3">
                <div>
                    <p className="text-sm text-[var(--muted)]">{title}</p>
                    <h3 className="mt-2 text-2xl font-bold tracking-tight">{value}</h3>
                </div>
                <div className="rounded-xl bg-[#E58A32]/10 p-3 text-[#E58A32]">
                    <Icon size={21} />
                </div>
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs">
                <span className={`flex items-center gap-1 font-semibold ${positive ? "text-emerald-500" : "text-red-500"}`}>
                    {positive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {change}
                </span>
                <span className="text-[var(--muted)]">{subtitle}</span>
            </div>
        </div>
    );
}

function StatusPill({ status }: { status: string }) {
    const styles: Record<string, string> = {
        "In Production": "bg-blue-500/10 text-blue-500",
        Confirmed: "bg-amber-500/10 text-amber-500",
        "Ready to Dispatch": "bg-violet-500/10 text-violet-500",
        Delivered: "bg-emerald-500/10 text-emerald-500",
    };

    return (
        <span className={`whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || "bg-gray-500/10 text-gray-500"}`}>
            {status}
        </span>
    );
}

export default function AdminDashboardPage() {
    return (
        <div className="space-y-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E58A32]">
                        Operations Overview
                    </p>
                    <h1 className="mt-2 text-2xl font-bold sm:text-3xl">
                        Manufacturing Dashboard
                    </h1>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                        Overview of sales, procurement, inventory and production.
                    </p>
                </div>

                <span className="w-fit rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs font-semibold text-amber-600">
                    DEMO ANALYTICS · SAMPLE DATA
                </span>
            </div>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard
                    title="Total Sales"
                    value="₹24.85 L"
                    change="12.8%"
                    icon={IndianRupee}
                    subtitle="vs previous period"
                />
                <MetricCard
                    title="Customer Orders"
                    value="48"
                    change="8.2%"
                    icon={ShoppingCart}
                    subtitle="vs previous period"
                />
                <MetricCard
                    title="Active Production"
                    value="16"
                    change="4.5%"
                    icon={Factory}
                    subtitle="orders in progress"
                />
                <MetricCard
                    title="Total Customers"
                    value="126"
                    change="6.4%"
                    icon={Users}
                    subtitle="vs previous period"
                />
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <MetricCard
                    title="Raw Material Stock"
                    value="12,480 kg"
                    change="5.2%"
                    icon={Boxes}
                    positive={false}
                    subtitle="stock movement"
                />
                <MetricCard
                    title="Finished Goods"
                    value="2,840 units"
                    change="9.1%"
                    icon={PackageCheck}
                    subtitle="available quantity"
                />
                <MetricCard
                    title="Pending Dispatch"
                    value="09"
                    change="2 orders"
                    icon={Truck}
                    positive={false}
                    subtitle="awaiting dispatch"
                />
                <MetricCard
                    title="Open Enquiries"
                    value="23"
                    change="3 new"
                    icon={Activity}
                    subtitle="awaiting response"
                />
            </section>

            <section className="grid gap-5 xl:grid-cols-3">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 xl:col-span-2">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                        <div>
                            <h2 className="font-semibold">Sales & Production Trend</h2>
                            <p className="mt-1 text-xs text-[var(--muted)]">
                                Monthly comparison · Sample values in thousands
                            </p>
                        </div>
                        <span className="rounded-lg border border-[var(--border)] px-3 py-2 text-xs">
                            Jan – Aug 2026
                        </span>
                    </div>

                    <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={monthlyData}>
                                <defs>
                                    <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#E58A32" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#E58A32" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="productionGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#4D91C6" stopOpacity={0.25} />
                                        <stop offset="95%" stopColor="#4D91C6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis dataKey="month" tick={{ fill: "var(--muted)", fontSize: 12 }} />
                                <YAxis tick={{ fill: "var(--muted)", fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{
                                        background: "var(--surface)",
                                        border: "1px solid var(--border)",
                                        borderRadius: 12,
                                        color: "var(--foreground)",
                                    }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="sales"
                                    name="Sales"
                                    stroke="#E58A32"
                                    fill="url(#salesGradient)"
                                    strokeWidth={2}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="production"
                                    name="Production"
                                    stroke="#4D91C6"
                                    fill="url(#productionGradient)"
                                    strokeWidth={2}
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <h2 className="font-semibold">Inventory Alerts</h2>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                        Materials requiring attention
                    </p>

                    <div className="mt-5 space-y-3">
                        {stockAlerts.map((item) => (
                            <div key={item.name} className="rounded-xl border border-[var(--border)] p-4">
                                <div className="flex items-start justify-between gap-2">
                                    <p className="text-sm font-semibold">{item.name}</p>
                                    <span className="rounded-md bg-amber-500/10 px-2 py-1 text-[10px] font-semibold text-amber-600">
                                        {item.level}
                                    </span>
                                </div>
                                <p className="mt-2 text-lg font-bold">{item.quantity}</p>
                                <p className="mt-1 text-xs text-[var(--muted)]">Demo stock quantity</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="grid gap-5 xl:grid-cols-2">
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <div className="mb-5">
                        <h2 className="font-semibold">Production Performance</h2>
                        <p className="mt-1 text-xs text-[var(--muted)]">
                            Planned versus completed units · Demo data
                        </p>
                    </div>

                    <div className="h-[260px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={productionData} layout="vertical" margin={{ left: 10, right: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                                <XAxis type="number" tick={{ fill: "var(--muted)", fontSize: 11 }} />
                                <YAxis dataKey="name" type="category" width={105} tick={{ fill: "var(--muted)", fontSize: 11 }} />
                                <Tooltip
                                    contentStyle={{
                                        background: "var(--surface)",
                                        border: "1px solid var(--border)",
                                        borderRadius: 12,
                                        color: "var(--foreground)",
                                    }}
                                />
                                <Bar dataKey="planned" name="Planned" fill="#4D91C6" radius={[0, 5, 5, 0]} />
                                <Bar dataKey="completed" name="Completed" fill="#E58A32" radius={[0, 5, 5, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                    <div className="mb-5 flex items-center justify-between">
                        <div>
                            <h2 className="font-semibold">Recent Customer Orders</h2>
                            <p className="mt-1 text-xs text-[var(--muted)]">
                                Latest demo order activity
                            </p>
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[520px] text-left text-sm">
                            <thead>
                                <tr className="border-b border-[var(--border)] text-xs text-[var(--muted)]">
                                    <th className="pb-3 font-medium">Order</th>
                                    <th className="pb-3 font-medium">Customer / Product</th>
                                    <th className="pb-3 font-medium">Value</th>
                                    <th className="pb-3 font-medium">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order.ref} className="border-b border-[var(--border)] last:border-0">
                                        <td className="py-4 font-semibold">{order.ref}</td>
                                        <td className="py-4">
                                            <p>{order.customer}</p>
                                            <p className="mt-1 text-xs text-[var(--muted)]">{order.product}</p>
                                        </td>
                                        <td className="py-4 whitespace-nowrap">{order.amount}</td>
                                        <td className="py-4"><StatusPill status={order.status} /></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-[#E58A32]/10 p-3 text-[#E58A32]">
                        <Activity size={20} />
                    </div>
                    <div>
                        <h2 className="font-semibold">Dashboard data notice</h2>
                        <p className="mt-1 text-xs text-[var(--muted)]">
                            Dashboard charts and summary cards currently use illustrative sample data.
                            We will connect them to the shared LocalStorage records as the Admin modules
                            are implemented.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
