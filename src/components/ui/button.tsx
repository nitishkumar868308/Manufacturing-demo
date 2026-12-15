
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "danger" | "ghost";
    loading?: boolean;
    children: ReactNode;
}

export default function Button({
    variant = "primary",
    loading = false,
    children,
    className = "",
    disabled,
    ...props
}: ButtonProps) {
    const variants = {
        primary:
            "bg-accent text-[#111C2B] hover:bg-accent-hover border border-accent",
        secondary:
            "bg-primary text-white hover:bg-primary-hover border border-border",
        outline:
            "bg-transparent border border-border text-foreground hover:border-accent hover:text-accent",
        danger:
            "bg-red-600 text-white hover:bg-red-700 border border-red-600",
        ghost:
            "bg-transparent border border-transparent text-muted hover:bg-surface-secondary hover:text-foreground",
    };

    return (
        <button
            {...props}
            disabled={disabled || loading}
            className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-5 py-2.5 text-sm font-semibold transition-all duration-200 disabled:opacity-50 ${variants[variant]} ${className}`}
        >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {children}
        </button>
    );
}
