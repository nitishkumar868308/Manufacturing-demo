
import Link from "next/link";
import {
    ArrowUpRight,
    Factory,
    Mail,
    MapPin,
    Phone,
} from "lucide-react";
import { websiteFooterLinks } from "@/data/website/navigation";

function FooterColumn({
    title,
    links,
}: {
    title: string;
    links: { label: string; href: string }[];
}) {
    return (
        <div>
            <h3 className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-[var(--foreground)]">
                {title}
            </h3>
            <ul className="space-y-3">
                {links.map((link) => (
                    <li key={link.href}>
                        <Link
                            href={link.href}
                            className="text-sm text-[var(--muted)] transition hover:text-[#E58A32]"
                        >
                            {link.label}
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function WebsiteFooter() {
    return (
        <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
            <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
                <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                        <Link href="/" className="inline-flex items-center gap-3">
                            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E58A32] text-[#111C2B]">
                                <Factory size={24} />
                            </span>
                            <span>
                                <span className="block text-lg font-bold text-[var(--foreground)]">
                                    INDUSTRIAL
                                </span>
                                <span className="block text-[9px] tracking-[0.28em] text-[var(--muted)]">
                                    MANUFACTURING
                                </span>
                            </span>
                        </Link>

                        <p className="mt-6 max-w-sm text-sm leading-7 text-[var(--muted)]">
                            Manufacturing solutions, engineered around your product
                            requirements, specifications and project needs.
                        </p>

                        <div className="mt-7 space-y-3">
                            <p className="flex items-center gap-3 text-sm text-[var(--muted)]">
                                <Mail size={16} className="text-[#E58A32]" />
                                Add official business email
                            </p>
                            <p className="flex items-center gap-3 text-sm text-[var(--muted)]">
                                <Phone size={16} className="text-[#E58A32]" />
                                Add official contact number
                            </p>
                            <p className="flex items-center gap-3 text-sm text-[var(--muted)]">
                                <MapPin size={16} className="text-[#E58A32]" />
                                Add registered business address
                            </p>
                        </div>
                    </div>

                    <FooterColumn title="Company" links={websiteFooterLinks.company} />
                    <FooterColumn title="Solutions" links={websiteFooterLinks.solutions} />
                    <FooterColumn title="Support" links={websiteFooterLinks.support} />
                </div>

                <div className="mt-14 flex flex-col justify-between gap-4 border-t border-[var(--border)] pt-7 sm:flex-row sm:items-center">
                    <p className="text-xs text-[var(--muted)]">
                        © 2026 Industrial Manufacturing. Demo website.
                    </p>
                    <Link
                        href="/quote"
                        className="inline-flex items-center gap-2 text-xs font-bold text-[#E58A32]"
                    >
                        Discuss Your Requirement <ArrowUpRight size={14} />
                    </Link>
                </div>
            </div>
        </footer>
    );
}
