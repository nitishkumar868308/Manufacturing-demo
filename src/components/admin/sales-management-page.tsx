
"use client";

import { useEffect, useMemo, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import {
    Plus,
    Search,
    Pencil,
    Trash2,
    Eye,
    X,
    Download,
    RefreshCw,
} from "lucide-react";
import toast from "react-hot-toast";
import {
    salesConfigs,
    type SalesModule,
    type SalesRecord,
    type SalesField,
} from "@/data/admin/sales-config";

type Props = {
    module: SalesModule;
};

function createReference(prefix: string) {
    return `${prefix}-${Date.now().toString().slice(-8)}`;
}

function formatDate(value?: string) {
    if (!value) return "—";
    const date = new Date(value);
    return Number.isNaN(date.getTime())
        ? value
        : date.toLocaleDateString("en-IN");
}

function makeValidationSchema(fields: SalesField[]) {
    return Yup.object().shape(
        Object.fromEntries(
            fields.map((field) => [
                field.name,
                field.required
                    ? field.type === "email"
                        ? Yup.string().email("Enter a valid email").required(`${field.label} is required`)
                        : Yup.string().required(`${field.label} is required`)
                    : Yup.string(),
            ])
        )
    );
}

function getInitialValues(
    fields: SalesField[],
    record?: SalesRecord
): Record<string, string> {
    return Object.fromEntries(
        fields.map((field) => [
            field.name,
            String(record?.[field.name] ?? (field.type === "select" ? field.options?.[0] ?? "" : "")),
        ])
    );
}

function StatusLabel({ status }: { status?: string }) {
    const color =
        status === "Active" || status === "Converted" || status === "Accepted"
            ? "bg-emerald-500/10 text-emerald-500"
            : status === "Inactive" || status === "Closed" || status === "Rejected"
                ? "bg-red-500/10 text-red-500"
                : status === "New" || status === "Received" || status === "Prospect"
                    ? "bg-blue-500/10 text-blue-500"
                    : "bg-amber-500/10 text-amber-500";

    return (
        <span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold ${color}`}>
            {status || "—"}
        </span>
    );
}

function RecordModal({
    module,
    record,
    mode,
    onClose,
    onSave,
}: {
    module: SalesModule;
    record?: SalesRecord;
    mode: "add" | "edit" | "view";
    onClose: () => void;
    onSave: (values: Record<string, string>) => void;
}) {
    const config = salesConfigs[module];
    const fields = config.fields;
    const readOnly = mode === "view";

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/65 p-3 sm:p-6">
            <div className="my-auto w-full max-w-3xl overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4 sm:px-6">
                    <div>
                        <h2 className="text-lg font-bold">
                            {mode === "add" ? `Add ${config.singular}` : mode === "edit" ? `Edit ${config.singular}` : `${config.singular} Details`}
                        </h2>
                        <p className="mt-1 text-xs text-[var(--muted)]">
                            {mode === "view" ? "Review saved record information." : "Enter the details below. Required fields are validated."}
                        </p>
                    </div>
                    <button onClick={onClose} className="rounded-lg p-2 hover:bg-[var(--background)]" aria-label="Close modal">
                        <X size={20} />
                    </button>
                </div>

                <Formik
                    initialValues={getInitialValues(fields, record)}
                    validationSchema={makeValidationSchema(fields)}
                    enableReinitialize
                    onSubmit={(values) => onSave(values)}
                >
                    {({ isSubmitting }) => (
                        <Form>
                            <div className="grid max-h-[65vh] gap-4 overflow-y-auto p-5 sm:grid-cols-2 sm:p-6">
                                {fields.map((field) => (
                                    <div key={field.name} className={field.type === "textarea" ? "sm:col-span-2" : ""}>
                                        <label className="mb-2 block text-sm font-medium">
                                            {field.label}
                                            {field.required && <span className="ml-1 text-red-500">*</span>}
                                        </label>

                                        {field.type === "textarea" ? (
                                            <Field
                                                as="textarea"
                                                name={field.name}
                                                rows={3}
                                                readOnly={readOnly}
                                                placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                                                className="w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 py-3 text-sm outline-none focus:border-[#E58A32] read-only:opacity-70"
                                            />
                                        ) : field.type === "select" ? (
                                            <Field
                                                as="select"
                                                name={field.name}
                                                disabled={readOnly}
                                                className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm outline-none focus:border-[#E58A32] disabled:opacity-70"
                                            >
                                                {(field.options || []).map((option) => (
                                                    <option key={option} value={option}>{option}</option>
                                                ))}
                                            </Field>
                                        ) : (
                                            <Field
                                                name={field.name}
                                                type={field.type || "text"}
                                                readOnly={readOnly}
                                                min={field.type === "number" ? 1 : undefined}
                                                placeholder={field.placeholder || `Enter ${field.label.toLowerCase()}`}
                                                className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm outline-none focus:border-[#E58A32] read-only:opacity-70"
                                            />
                                        )}

                                        {!readOnly && (
                                            <ErrorMessage
                                                name={field.name}
                                                component="p"
                                                className="mt-1 text-xs text-red-500"
                                            />
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap justify-end gap-3 border-t border-[var(--border)] px-5 py-4 sm:px-6">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="rounded-xl border border-[var(--border)] px-5 py-2.5 text-sm font-medium"
                                >
                                    {readOnly ? "Close" : "Cancel"}
                                </button>

                                {!readOnly && (
                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="rounded-xl bg-[#E58A32] px-6 py-2.5 text-sm font-semibold text-[#111C2B] hover:bg-[#f0a34f] disabled:opacity-60"
                                    >
                                        {mode === "add" ? "Save Record" : "Update Record"}
                                    </button>
                                )}
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
        </div>
    );
}

export default function SalesManagementPage({ module }: Props) {
    const config = salesConfigs[module];

    const [records, setRecords] = useState<SalesRecord[]>([]);
    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [modalMode, setModalMode] = useState<"add" | "edit" | "view" | null>(null);
    const [selected, setSelected] = useState<SalesRecord | undefined>();
    const [deleteTarget, setDeleteTarget] = useState<SalesRecord | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        try {
            const raw = localStorage.getItem(config.storageKey);

            if (raw === null) {
                localStorage.setItem(config.storageKey, JSON.stringify(config.seed));
                setRecords(config.seed);
            } else {
                const parsed: unknown = JSON.parse(raw);
                setRecords(Array.isArray(parsed) ? parsed as SalesRecord[] : []);
            }
        } catch {
            toast.error("Unable to load records");
            setRecords([]);
        } finally {
            setLoading(false);
        }
    }, [config.storageKey, config.seed]);

    function persist(next: SalesRecord[]) {
        try {
            localStorage.setItem(config.storageKey, JSON.stringify(next));
            setRecords(next);
            return true;
        } catch {
            toast.error("Unable to save. Browser storage may be full.");
            return false;
        }
    }

    function openAdd() {
        setSelected(undefined);
        setModalMode("add");
    }

    function openEdit(record: SalesRecord) {
        setSelected(record);
        setModalMode("edit");
    }

    function openView(record: SalesRecord) {
        setSelected(record);
        setModalMode("view");
    }

    function saveRecord(values: Record<string, string>) {
        const now = new Date().toISOString();

        if (modalMode === "edit" && selected) {
            const updated = records.map((item) =>
                item.id === selected.id
                    ? { ...item, ...values, updatedAt: now }
                    : item
            );

            if (persist(updated)) {
                toast.success(`${config.singular} updated successfully`);
                setModalMode(null);
            }
            return;
        }

        const prefix = module === "customers" ? "CUS" : module === "enquiries" ? "ENQ" : "RFQ";
        const newRecord: SalesRecord = {
            ...values,
            id: createReference(prefix),
            createdAt: now,
        };

        if (persist([newRecord, ...records])) {
            toast.success(`${config.singular} added successfully`);
            setModalMode(null);
        }
    }

    function confirmDelete() {
        if (!deleteTarget) return;

        if (persist(records.filter((item) => item.id !== deleteTarget.id))) {
            toast.success(`${config.singular} deleted`);
        }
        setDeleteTarget(null);
    }

    const filtered = useMemo(() => {
        return records.filter((record) => {
            const matchesSearch = Object.values(record).some((value) =>
                String(value ?? "").toLowerCase().includes(search.toLowerCase())
            );

            const matchesStatus =
                statusFilter === "All" || record.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [records, search, statusFilter]);

    function exportCsv() {
        if (!filtered.length) {
            toast.error("No records available to export");
            return;
        }

        const headers = config.columns.map((column) => column.label);
        const rows = filtered.map((record) =>
            config.columns.map((column) =>
                `"${String(record[column.key] ?? "").replace(/"/g, '""')}"`
            )
        );

        const csv = [headers, ...rows.map((row) => row)].map((row) => row.join(",")).join("\n");
        const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `${module}-records.csv`;
        link.click();
        URL.revokeObjectURL(url);
        toast.success("CSV exported");
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#E58A32]">
                        Sales & Customer Management
                    </p>
                    <h1 className="mt-2 text-2xl font-bold sm:text-3xl">{config.title}</h1>
                    <p className="mt-1 max-w-2xl text-sm text-[var(--muted)]">{config.description}</p>
                </div>

                <button
                    onClick={openAdd}
                    className="flex items-center justify-center gap-2 rounded-xl bg-[#E58A32] px-5 py-3 text-sm font-semibold text-[#111C2B] hover:bg-[#f0a34f]"
                >
                    <Plus size={18} /> Add {config.singular}
                </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <p className="text-xs text-[var(--muted)]">Total Records</p>
                    <p className="mt-2 text-2xl font-bold">{records.length}</p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <p className="text-xs text-[var(--muted)]">Active / Open</p>
                    <p className="mt-2 text-2xl font-bold">
                        {records.filter((item) => !["Inactive", "Closed", "Rejected"].includes(item.status || "")).length}
                    </p>
                </div>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
                    <p className="text-xs text-[var(--muted)]">Currently Displayed</p>
                    <p className="mt-2 text-2xl font-bold">{filtered.length}</p>
                </div>
            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <div className="flex flex-col gap-3 border-b border-[var(--border)] p-4 md:flex-row md:items-center md:justify-between">
                    <div className="relative flex-1 md:max-w-md">
                        <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
                        <input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder={`Search ${config.title.toLowerCase()}...`}
                            className="h-11 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] pl-10 pr-3 text-sm outline-none focus:border-[#E58A32]"
                        />
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <select
                            value={statusFilter}
                            onChange={(event) => setStatusFilter(event.target.value)}
                            className="h-11 min-w-36 rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm outline-none"
                        >
                            <option value="All">All Statuses</option>
                            {config.statuses.map((status) => (
                                <option key={status} value={status}>{status}</option>
                            ))}
                        </select>

                        <button
                            onClick={() => {
                                setSearch("");
                                setStatusFilter("All");
                            }}
                            className="flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] px-3 text-sm"
                        >
                            <RefreshCw size={15} /> Reset
                        </button>

                        <button
                            onClick={exportCsv}
                            className="flex h-11 items-center gap-2 rounded-xl border border-[var(--border)] px-3 text-sm"
                        >
                            <Download size={15} /> Export
                        </button>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left text-sm">
                        <thead className="bg-[var(--background)]">
                            <tr className="text-xs text-[var(--muted)]">
                                {config.columns.map((column) => (
                                    <th key={column.key} className="px-5 py-4 font-semibold">{column.label}</th>
                                ))}
                                <th className="px-5 py-4 font-semibold">Created</th>
                                <th className="px-5 py-4 text-right font-semibold">Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan={config.columns.length + 2} className="p-10 text-center text-[var(--muted)]">
                                        Loading records...
                                    </td>
                                </tr>
                            ) : filtered.length === 0 ? (
                                <tr>
                                    <td colSpan={config.columns.length + 2} className="p-12 text-center">
                                        <div className="mx-auto max-w-sm">
                                            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--background)] text-[var(--muted)]">
                                                <Search size={20} />
                                            </div>
                                            <p className="font-semibold">No records found</p>
                                            <p className="mt-1 text-xs text-[var(--muted)]">
                                                Try changing your search or add a new record.
                                            </p>
                                        </div>
                                    </td>
                                </tr>
                            ) : (
                                filtered.map((record) => (
                                    <tr key={record.id} className="border-t border-[var(--border)] transition hover:bg-[var(--background)]/60">
                                        {config.columns.map((column) => (
                                            <td key={column.key} className="px-5 py-4">
                                                {column.key === "status" ? (
                                                    <StatusLabel status={record[column.key]} />
                                                ) : (
                                                    <span className="block max-w-[240px] truncate">
                                                        {column.key === "targetDate" ? formatDate(record[column.key]) : record[column.key] || "—"}
                                                    </span>
                                                )}
                                            </td>
                                        ))}
                                        <td className="whitespace-nowrap px-5 py-4 text-xs text-[var(--muted)]">
                                            {formatDate(record.createdAt)}
                                        </td>
                                        <td className="px-5 py-4">
                                            <div className="flex justify-end gap-1">
                                                <button onClick={() => openView(record)} title="View" className="rounded-lg p-2 hover:bg-blue-500/10 hover:text-blue-500">
                                                    <Eye size={16} />
                                                </button>
                                                <button onClick={() => openEdit(record)} title="Edit" className="rounded-lg p-2 hover:bg-amber-500/10 hover:text-amber-500">
                                                    <Pencil size={16} />
                                                </button>
                                                <button onClick={() => setDeleteTarget(record)} title="Delete" className="rounded-lg p-2 hover:bg-red-500/10 hover:text-red-500">
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="border-t border-[var(--border)] px-5 py-3 text-xs text-[var(--muted)]">
                    Showing {filtered.length} of {records.length} records
                </div>
            </div>

            {modalMode && (
                <RecordModal
                    module={module}
                    record={selected}
                    mode={modalMode}
                    onClose={() => setModalMode(null)}
                    onSave={saveRecord}
                />
            )}

            {deleteTarget && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/65 p-4">
                    <div className="w-full max-w-md rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-2xl">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                            <Trash2 size={21} />
                        </div>
                        <h2 className="text-lg font-bold">Delete {config.singular}?</h2>
                        <p className="mt-2 text-sm text-[var(--muted)]">
                            This will permanently remove this demo record from LocalStorage.
                            This action cannot be undone.
                        </p>
                        <div className="mt-6 flex justify-end gap-3">
                            <button onClick={() => setDeleteTarget(null)} className="rounded-xl border border-[var(--border)] px-4 py-2.5 text-sm">
                                Cancel
                            </button>
                            <button onClick={confirmDelete} className="rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700">
                                Delete Record
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
