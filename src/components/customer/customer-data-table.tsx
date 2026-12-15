
"use client";

import { Search, Inbox } from "lucide-react";
import { useMemo, useState } from "react";

export interface CustomerTableColumn {
    key: string;
    label: string;
}

export default function CustomerDataTable({
    columns,
    rows,
    emptyMessage = "No records found.",
}: {
    columns: CustomerTableColumn[];
    rows: Record<string, string | number | undefined>[];
    emptyMessage?: string;
}) {
    const [search, setSearch] = useState("");

    const filtered = useMemo(() => {
        const term = search.toLowerCase().trim();
        if (!term) return rows;

        return rows.filter((row) =>
            Object.values(row).some((value) => String(value).toLowerCase().includes(term)),
        );
    }, [rows, search]);

    return (
        <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]">
            <div className="border-b border-[var(--border)] p-4">
                <div className="relative max-w-sm">
                    <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search records..."
                        className="w-full rounded-lg border border-[var(--border)] bg-[var(--background)] py-2.5 pl-10 pr-4 text-sm text-[var(--foreground)] outline-none focus:border-[#E58A32]"
                    />
                </div>
            </div>

            {filtered.length === 0 ? (
                <div className="flex min-h-[220px] flex-col items-center justify-center px-6 text-center">
                    <Inbox size={32} className="text-[var(--muted)]" />
                    <p className="mt-4 font-semibold text-[var(--foreground)]">{emptyMessage}</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">Try a different search term.</p>
                </div>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left text-sm">
                        <thead className="bg-[var(--background)]">
                            <tr>
                                {columns.map((column) => (
                                    <th key={column.key} className="px-5 py-4 text-xs font-bold uppercase tracking-wide text-[var(--muted)]">
                                        {column.label}
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border)]">
                            {filtered.map((row, index) => (
                                <tr key={String(row.id ?? index)} className="hover:bg-[var(--background)]">
                                    {columns.map((column) => (
                                        <td key={column.key} className="px-5 py-4 text-[var(--foreground)]">
                                            {row[column.key] ?? "—"}
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            <div className="border-t border-[var(--border)] px-5 py-3 text-xs text-[var(--muted)]">
                Showing {filtered.length} of {rows.length} records
            </div>
        </div>
    );
}
