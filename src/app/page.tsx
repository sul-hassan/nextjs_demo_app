import Link from "next/link";

export default function HomePage() {
  return (
    <article className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-8">
      <h1 className="mb-4 text-2xl font-semibold text-[var(--accent)]">Home</h1>
      <p className="mb-4 text-[var(--muted)]">
        This is a Next.js 14 App Router app in TypeScript with Tailwind CSS. Use{" "}
        <code className="rounded bg-black/30 px-1.5 py-0.5 text-sm">npm run build</code> then{" "}
        <code className="rounded bg-black/30 px-1.5 py-0.5 text-sm">npm start</code> for a
        production-style run.
      </p>
      <p className="text-[var(--muted)]">
        Try the sample API:{" "}
        <Link href="/api/status" className="text-[var(--accent)] underline">
          /api/status
        </Link>
      </p>
    </article>
  );
}
