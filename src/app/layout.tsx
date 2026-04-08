import type { Metadata } from "next";
import { SiteNav } from "@/components/SiteNav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Next.js Demo",
  description: "TypeScript App Router demo for deployment testing",
  icons: [{ url: "/favicon.svg", type: "image/svg+xml" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen antialiased">
        <SiteNav />
        <main className="mx-auto max-w-3xl px-6 py-10">{children}</main>
        <footer className="border-t border-[var(--border)] px-6 py-6 text-center text-sm text-[var(--muted)]">
          Dummy Next.js site for deployment pipeline tests
        </footer>
      </body>
    </html>
  );
}
