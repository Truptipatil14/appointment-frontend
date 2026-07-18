import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const board = [
  { time: "06:30", label: "Sunrise Flow", status: "OPEN" },
  { time: "08:00", label: "Hatha Basics", status: "OPEN" },
  { time: "09:30", label: "Vinyasa", status: "FULL" },
  { time: "17:30", label: "Restorative", status: "OPEN" },
  { time: "18:30", label: "Power Yoga", status: "OPEN" },
  { time: "19:30", label: "Yin & Breath", status: "FULL" },
];

export default function Landing() {
  const { user } = useAuth();
  const dashboardPath =
    user?.role === "admin" ? "/provider/availability" : "/book";

  return (
    <div>
      <section className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-2 md:items-center md:py-24">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
            Trupti Yoga · Studio bookings
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[1.05] text-[var(--ink)] md:text-6xl">
            Find your mat.
            <br />
            Take the slot.
            <br />
            <span className="text-[var(--primary)]">Breathe.</span>
          </h1>
          <p className="mt-6 max-w-md text-lg text-[var(--muted)]">
            See exactly which classes with Trupti still have space this
            week and reserve your spot in seconds — no calls, no waiting
            on a reply.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={user ? dashboardPath : "/register"}
              className="rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)]"
            >
              {user ? "Go to dashboard" : "Create an account"}
            </Link>
            {!user && (
              <Link
                to="/login"
                className="rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:border-[var(--primary)]"
              >
                I already have one
              </Link>
            )}
          </div>
        </div>

        <div className="rounded-2xl bg-[var(--ink)] p-6 shadow-[0_20px_60px_-15px_rgba(11,27,51,0.5)]">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/50">
              Today · Trupti's classes
            </span>
            <span className="flex h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
          </div>
          <ul className="mt-3 divide-y divide-white/10">
            {board.map((slot) => (
              <li
                key={slot.time}
                className="flex items-center justify-between py-2.5 font-mono text-sm text-white"
              >
                <span className="flex items-baseline gap-3">
                  <span className="tracking-wider">{slot.time}</span>
                  <span className="font-sans text-white/70">
                    {slot.label}
                  </span>
                </span>
                <span
                  className={
                    slot.status === "OPEN"
                      ? "text-emerald-400"
                      : "text-white/30"
                  }
                >
                  {slot.status}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 md:grid-cols-3">
          <Feature
            eyebrow="For students"
            title="See only real openings"
            body="Every class on screen has an actual open mat right now — full sessions and Trupti's own hours are already filtered out."
          />
          <Feature
            eyebrow="For Trupti"
            title="Set your week once"
            body="Lay out your teaching hours per day and Trupti Yoga turns them into bookable class slots automatically."
          />
          <Feature
            eyebrow="For everyone"
            title="No overbooked mats"
            body="Every booking is checked against the schedule first, so two students never land on the same slot."
          />
        </div>
      </section>
    </div>
  );
}

function Feature({ eyebrow, title, body }) {
  return (
    <div>
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[var(--primary)]">
        {eyebrow}
      </p>
      <h3 className="mt-2 font-display text-2xl text-[var(--ink)]">{title}</h3>
      <p className="mt-2 text-[var(--muted)]">{body}</p>
    </div>
  );
}
