export default function Loader({ label = "Loading" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-[var(--muted)]">
      <span className="relative flex h-8 w-8">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--primary)] opacity-30" />
        <span className="relative inline-flex h-8 w-8 rounded-full border-2 border-[var(--sky-deep)] border-t-[var(--primary)]" />
      </span>
      <p className="text-sm font-medium">{label}</p>
    </div>
  );
}
