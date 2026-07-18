const styles = {
  Pending: "text-[var(--warning)] bg-[var(--warning-bg)]",
  Confirmed: "text-[var(--primary-dark)] bg-[var(--sky)]",
  Completed: "text-[var(--success)] bg-[var(--success-bg)]",
  Cancelled: "text-[var(--danger)] bg-[var(--danger-bg)]",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase font-mono ${
        styles[status] || "text-[var(--muted)] bg-[var(--sky)]"
      }`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
