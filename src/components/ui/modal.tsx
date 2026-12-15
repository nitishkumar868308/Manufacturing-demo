
"use client";

import { useEffect, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: string;
    description?: string;
    children: ReactNode;
    maxWidth?: string;
}

export default function Modal({
    open,
    onClose,
    title,
    description,
    children,
    maxWidth = "max-w-xl",
}: ModalProps) {
    useEffect(() => {
        if (!open) return;

        const handleKey = (event: KeyboardEvent) => {
            if (event.key === "Escape") onClose();
        };

        document.addEventListener("keydown", handleKey);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", handleKey);
            document.body.style.overflow = "";
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) onClose();
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="modal-title"
                className={`w-full ${maxWidth} max-h-[90vh] overflow-y-auto rounded-lg border border-border bg-surface shadow-2xl`}
            >
                <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-surface px-5 py-4">
                    <div>
                        <h2 id="modal-title" className="text-lg font-bold text-foreground">
                            {title}
                        </h2>

                        {description && (
                            <p className="mt-1 text-xs text-muted">{description}</p>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close modal"
                        className="rounded-md p-2 text-muted hover:bg-surface-secondary hover:text-foreground"
                    >
                        <X size={19} />
                    </button>
                </div>

                <div className="p-5">{children}</div>
            </div>
        </div>
    );
}
