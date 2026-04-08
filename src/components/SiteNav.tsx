import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/api/status", label: "API status" },
] as const;

export function SiteNav() {
  return (
    <header className="border-b border-[var(--border)] bg-[var(--card)]">
      <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="font-semibold text-[var(--accent)]">
          Next.js Demo
        </Link>
        <nav className="flex flex-wrap gap-4 text-sm">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-[var(--muted)] hover:text-[var(--text)]"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
