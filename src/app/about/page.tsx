export default function AboutPage() {
  return (
    <article className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-8">
      <h1 className="mb-4 text-2xl font-semibold text-[var(--accent)]">About</h1>
      <p className="text-[var(--muted)]">
        This project exists to validate your Node/Next deployment flow: standalone output,
        environment variables, and reverse-proxy routing to the Next server.
      </p>
    </article>
  );
}
