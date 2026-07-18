import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[calc(100vh-73px)] max-w-md flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-sm text-[var(--primary)]">404</p>
      <h1 className="mt-2 font-display text-3xl text-[var(--ink)]">
        Nothing booked here
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        That page doesn't exist. Let's get you back on schedule.
      </p>
      <Link
        to="/"
        className="mt-6 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)]"
      >
        Back home
      </Link>
    </div>
  );
}
