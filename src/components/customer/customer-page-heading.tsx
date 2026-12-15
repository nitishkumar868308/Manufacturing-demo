
import type { ReactNode } from "react";

export default function CustomerPageHeading({
    title,
    description,
    action,
}: {
    title: string;
    description: string;
    action?: ReactNode;
}) {
    return (
        <div className="mb-8 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E58A32]">
                    Customer workspace
                </p>
                <h1 className="mt-3 text-3xl font-bold text-[var(--foreground)]">{title}</h1>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{description}</p>
            </div>
            {action}
        </div>
    );
}
