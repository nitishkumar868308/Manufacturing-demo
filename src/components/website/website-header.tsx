
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
    Menu,
    X,
    ArrowUpRight,
    Factory,
} from "lucide-react";
import ThemeToggle from "@/components/ui/theme-toggle";
import { websiteNavigation } from "@/data/website/navigation";

export default function WebsiteHeader() {
    const pathname = usePathname();
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/95 backdrop-blur-xl">
            <div className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
                <Link href="/" className="flex items-center gap-3">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E58A32] text-[#111C2B]">
                        <Factory size={24} strokeWidth={2.3} />
                    </span>
                    <span>
                        <span className="block text-lg font-bold tracking-wide text-[var(--foreground)]">
                            INDUSTRIAL
                        </span>
                        <span className="block text-[9px] font-semibold tracking-[0.28em] text-[var(--muted)]">
                            MANUFACTURING
                        </span>
                    </span>
                </Link>

                <nav className="hidden items-center gap-5 xl:flex">
                    {websiteNavigation.map((item) => {
                        const active =
                            item.href === "/"
                                ? pathname === "/"
                                : pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`text-[12px] font-semibold transition-colors ${active
                                        ? "text-[#E58A32]"
                                        : "text-[var(--muted)] hover:text-[var(--foreground)]"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                <div className="hidden items-center gap-3 xl:flex">
                    <ThemeToggle />
                    <Link
                        href="/quote"
                        className="flex items-center gap-2 rounded-lg bg-[#E58A32] px-5 py-3 text-xs font-bold text-[#111C2B] transition hover:bg-[#F4A34E]"
                    >
                        Request a Quote
                        <ArrowUpRight size={15} />
                    </Link>
                </div>

                <div className="flex items-center gap-3 xl:hidden">
                    <ThemeToggle />
                    <button
                        type="button"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle navigation"
                        className="rounded-lg border border-[var(--border)] p-2 text-[var(--foreground)]"
                    >
                        {mobileOpen ? <X size={21} /> : <Menu size={21} />}
                    </button>
                </div>
            </div>

            {mobileOpen && (
                <div className="border-t border-[var(--border)] bg-[var(--background)] px-5 py-5 xl:hidden">
                    <nav className="flex flex-col gap-1">
                        {websiteNavigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setMobileOpen(false)}
                                className={`rounded-lg px-4 py-3 text-sm font-medium ${pathname === item.href
                                        ? "bg-[#E58A32]/10 text-[#E58A32]"
                                        : "text-[var(--foreground)] hover:bg-[var(--surface)]"
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                    <Link
                        href="/quote"
                        onClick={() => setMobileOpen(false)}
                        className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-[#E58A32] px-4 py-3 text-sm font-bold text-[#111C2B]"
                    >
                        Request a Quote <ArrowUpRight size={16} />
                    </Link>
                </div>
            )}
        </header>
    );
}
