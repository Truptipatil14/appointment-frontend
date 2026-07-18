import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getProviderAppointments,
  updateAppointmentStatus,
  cancelAppointment,
} from "../../services/appointmentService";
import StatusBadge from "../../components/StatusBadge";
import Loader from "../../components/Loader";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
}

const NEXT_STATUS = {
  Pending: "Confirmed",
  Confirmed: "Completed",
};

export default function ProviderAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [busyId, setBusyId] = useState(null);

  const load = async () => {
    try {
      const { data } = await getProviderAppointments();
      setAppointments(data.data || []);
    } catch {
      toast.error("Couldn't load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const advance = async (a) => {
    const next = NEXT_STATUS[a.status];
    if (!next) return;
    setBusyId(a._id);
    try {
      await updateAppointmentStatus(a._id, next);
      setAppointments((prev) =>
        prev.map((item) =>
          item._id === a._id ? { ...item, status: next } : item
        )
      );
    } catch {
      toast.error("Couldn't update status");
    } finally {
      setBusyId(null);
    }
  };

  const decline = async (id) => {
    setBusyId(id);
    try {
      await cancelAppointment(id);
      setAppointments((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, status: "Cancelled" } : item
        )
      );
    } catch {
      toast.error("Couldn't cancel");
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
        Instructor dashboard
      </p>
      <h1 className="mt-2 font-display text-4xl text-[var(--ink)]">
        Bookings
      </h1>

      {loading ? (
        <Loader label="Loading bookings" />
      ) : appointments.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-[var(--border)] p-8 text-center text-[var(--muted)]">
          No one has booked a class with you yet.
        </div>
      ) : (
        <ul className="mt-8 space-y-3">
          {appointments.map((a) => (
            <li
              key={a._id}
              className="flex flex-col gap-3 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-display text-lg text-[var(--ink)]">
                  {a.userId?.name || "Student"}
                </p>
                <p className="font-mono text-sm text-[var(--muted)]">
                  {formatDate(a.appointmentDate)} · {a.startTime}–{a.endTime}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">{a.reason}</p>
              </div>
              <div className="flex items-center gap-2">
                <StatusBadge status={a.status} />
                {NEXT_STATUS[a.status] && (
                  <button
                    onClick={() => advance(a)}
                    disabled={busyId === a._id}
                    className="rounded-full bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[var(--primary-dark)] disabled:opacity-60"
                  >
                    Mark {NEXT_STATUS[a.status].toLowerCase()}
                  </button>
                )}
                {["Pending", "Confirmed"].includes(a.status) && (
                  <button
                    onClick={() => decline(a._id)}
                    disabled={busyId === a._id}
                    className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--danger)] transition hover:border-[var(--danger)] disabled:opacity-60"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
