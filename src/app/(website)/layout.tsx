
import type { ReactNode } from "react";
import WebsiteHeader from "@/components/website/website-header";
import WebsiteFooter from "@/components/website/website-footer";

export default function WebsiteLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <>
            <WebsiteHeader />
            <main className="min-h-screen">{children}</main>
            <WebsiteFooter />
        </>
    );
}
