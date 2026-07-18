import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  getMyAppointments,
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

export default function MyAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  const load = async () => {
    try {
      const { data } = await getMyAppointments();
      setAppointments(data.data || []);
    } catch {
      toast.error("Couldn't load your classes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleCancel = async (id) => {
    setCancellingId(id);
    try {
      await cancelAppointment(id);
      toast.success("Appointment cancelled");
      setAppointments((prev) =>
        prev.map((a) => (a._id === id ? { ...a, status: "Cancelled" } : a))
      );
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't cancel");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
        Your practice
      </p>
      <h1 className="mt-2 font-display text-4xl text-[var(--ink)]">
        My classes
      </h1>

      {loading ? (
        <Loader label="Loading your classes" />
      ) : appointments.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-[var(--border)] p-8 text-center text-[var(--muted)]">
          You haven't booked a class yet.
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
                  {a.providerId?.name || "Trupti Yoga"}
                </p>
                <p className="font-mono text-sm text-[var(--muted)]">
                  {formatDate(a.appointmentDate)} · {a.startTime}–{a.endTime}
                </p>
                <p className="mt-1 text-sm text-[var(--muted)]">{a.reason}</p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={a.status} />
                {["Pending", "Confirmed"].includes(a.status) && (
                  <button
                    onClick={() => handleCancel(a._id)}
                    disabled={cancellingId === a._id}
                    className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--danger)] transition hover:border-[var(--danger)] disabled:opacity-60"
                  >
                    {cancellingId === a._id ? "Cancelling…" : "Cancel"}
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
