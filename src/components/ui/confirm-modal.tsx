
"use client";

import { AlertTriangle } from "lucide-react";
import Modal from "./modal";
import Button from "./button";

interface ConfirmModalProps {
    open: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title?: string;
    description: string;
    confirmText?: string;
    loading?: boolean;
}

export default function ConfirmModal({
    open,
    onClose,
    onConfirm,
    title = "Confirm Action",
    description,
    confirmText = "Confirm",
    loading = false,
}: ConfirmModalProps) {
    return (
        <Modal open={open} onClose={onClose} title={title} maxWidth="max-w-md">
            <div className="flex gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-accent">
                    <AlertTriangle size={22} />
                </div>

                <div>
                    <p className="text-sm leading-6 text-muted">{description}</p>
                </div>
            </div>

            <div className="mt-7 flex justify-end gap-3">
                <Button variant="outline" onClick={onClose}>
                    Cancel
                </Button>

                <Button
                    variant="danger"
                    onClick={onConfirm}
                    loading={loading}
                >
                    {confirmText}
                </Button>
            </div>
        </Modal>
    );
}
