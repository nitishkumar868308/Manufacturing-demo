
import type { Metadata, Viewport } from "next";
import Providers from "./providers";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Industrial Manufacturing | Engineering & Solutions",
    template: "%s | Industrial Manufacturing",
  },
  description:
    "Explore industrial manufacturing capabilities, engineered products, technical solutions and B2B quotation services.",
  keywords: [
    "Industrial Manufacturing",
    "Engineering",
    "Manufacturing Solutions",
    "Industrial Products",
    "B2B Manufacturing",
  ],
  applicationName: "Industrial Manufacturing Platform",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#111C2B",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
