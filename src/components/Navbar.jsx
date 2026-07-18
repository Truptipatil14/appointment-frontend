import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border)] bg-[var(--paper)]/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] font-mono text-sm font-bold text-white">
            T
          </span>
          <span className="font-display text-xl font-semibold text-[var(--ink)]">
            Trupti Yoga
          </span>
        </Link>

        <nav className="flex items-center gap-2 text-sm font-medium">
          {!user && (
            <>
              <Link
                to="/login"
                className="rounded-full px-4 py-2 text-[var(--ink)] hover:bg-[var(--sky)]"
              >
                Log in
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-[var(--primary)] px-4 py-2 text-white transition hover:bg-[var(--primary-dark)]"
              >
                Get started
              </Link>
            </>
          )}

          {user?.role === "user" && (
            <>
              <Link
                to="/book"
                className="rounded-full px-4 py-2 text-[var(--ink)] hover:bg-[var(--sky)]"
              >
                Book a class
              </Link>
              <Link
                to="/appointments"
                className="rounded-full px-4 py-2 text-[var(--ink)] hover:bg-[var(--sky)]"
              >
                My classes
              </Link>
            </>
          )}

          {user?.role === "admin" && (
            <>
              <Link
                to="/provider/availability"
                className="rounded-full px-4 py-2 text-[var(--ink)] hover:bg-[var(--sky)]"
              >
                Class schedule
              </Link>
              <Link
                to="/provider/appointments"
                className="rounded-full px-4 py-2 text-[var(--ink)] hover:bg-[var(--sky)]"
              >
                Bookings
              </Link>
            </>
          )}

          {user && (
            <button
              onClick={handleLogout}
              className="ml-2 rounded-full border border-[var(--border)] px-4 py-2 text-[var(--muted)] transition hover:border-[var(--danger)] hover:text-[var(--danger)]"
            >
              Log out
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}
