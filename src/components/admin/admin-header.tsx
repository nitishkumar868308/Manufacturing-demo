
"use client";

import { useState } from "react";
import { Menu, Search, Bell, Sun, Moon } from "lucide-react";
import { useTheme } from "@/context/theme-context";

type Props = {
    onMenuClick: () => void;
};

export default function AdminHeader({ onMenuClick }: Props) {
    const { theme, toggleTheme } = useTheme();
    const [search, setSearch] = useState("");

    return (
        <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--background)]/95 px-4 backdrop-blur md:px-7">
            <div className="flex min-w-0 items-center gap-3">
                <button
                    onClick={onMenuClick}
                    aria-label="Open navigation"
                    className="rounded-lg border border-[var(--border)] p-2 lg:hidden"
                >
                    <Menu size={20} />
                </button>

                <div className="hidden min-w-0 sm:block">
                    <p className="text-sm font-semibold text-[var(--foreground)]">
                        Manufacturing Management
                    </p>
                    <p className="text-xs text-[var(--muted)]">
                        Operations control centre
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-2">
                <div className="hidden w-60 items-center gap-2 rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 md:flex">
                    <Search size={16} className="text-[var(--muted)]" />
                    <input
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search module..."
                        className="h-10 w-full bg-transparent text-sm outline-none"
                    />
                </div>

                <button
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                    className="rounded-lg border border-[var(--border)] p-2.5 text-[var(--foreground)] hover:bg-[var(--surface)]"
                >
                    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                </button>

                <button
                    aria-label="Notifications"
                    className="relative rounded-lg border border-[var(--border)] p-2.5 text-[var(--foreground)] hover:bg-[var(--surface)]"
                >
                    <Bell size={18} />
                    <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#E58A32]" />
                </button>

                <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-[#E58A32] text-sm font-bold text-[#111C2B] sm:flex">
                    SA
                </div>
            </div>
        </header>
    );
}
