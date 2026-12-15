
import { Inbox } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
    title: string;
    description: string;
    action?: ReactNode;
}

export default function EmptyState({
    title,
    description,
    action,
}: EmptyStateProps) {
    return (
        <div className="flex min-h-64 flex-col items-center justify-center rounded-lg border border-dashed border-border bg-surface px-5 py-10 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-surface-secondary text-accent">
                <Inbox size={22} />
            </div>

            <h3 className="text-base font-semibold text-foreground">
                {title}
            </h3>

            <p className="mt-2 max-w-sm text-sm leading-6 text-muted">
                {description}
            </p>

            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}
