
export default function CustomerStatus({ status }: { status: string }) {
    const normalized = status.toUpperCase().replaceAll("_", " ");

    const color =
        ["DELIVERED", "ACCEPTED", "COMPLETED", "PASSED"].includes(normalized)
            ? "bg-emerald-500/10 text-emerald-500"
            : ["REJECTED", "FAILED", "CANCELLED"].includes(normalized)
                ? "bg-red-500/10 text-red-400"
                : ["IN PROGRESS", "PRODUCTION", "SENT", "DISPATCHED", "IN TRANSIT"].includes(normalized)
                    ? "bg-blue-500/10 text-blue-400"
                    : "bg-amber-500/10 text-amber-500";

    return (
        <span className={`inline-flex rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide ${color}`}>
            {normalized}
        </span>
    );
}
