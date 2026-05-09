export default function Loading() {
  return (
    <div className="mx-auto flex min-h-[40vh] max-w-6xl items-center justify-center px-4 py-12 sm:px-6">
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--card)] px-5 py-3 text-sm text-[var(--muted-foreground)]">
        Loading page...
      </div>
    </div>
  );
}
