
interface StatusBadgeProps {
    status: string;
}

const statusStyles: Record<string, string> = {
    active: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    published: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    delivered: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    accepted: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    confirmed: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    new: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    sent: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    in_production: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    under_review: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    quotation_sent: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    draft: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    inactive: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    rejected: "bg-red-500/10 text-red-400 border-red-500/20",
    cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
    closed: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    expired: "bg-red-500/10 text-red-400 border-red-500/20",
};

export default function StatusBadge({ status }: StatusBadgeProps) {
    const label = status.replaceAll("_", " ");

    return (
        <span
            className={`inline-flex items-center rounded border px-2.5 py-1 text-[11px] font-semibold capitalize ${statusStyles[status] ??
                "bg-surface-secondary text-muted border-border"
                }`}
        >
            {label}
        </span>
    );
}
