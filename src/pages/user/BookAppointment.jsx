import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { getAllAvailability } from "../../services/availabilityService";
import { getAvailableSlots } from "../../services/slotService";
import { bookAppointment } from "../../services/appointmentService";
import Loader from "../../components/Loader";

function todayISO() {
  return new Date().toISOString().split("T")[0];
}

export default function BookAppointment() {
  const [availability, setAvailability] = useState([]);
  const [loadingProviders, setLoadingProviders] = useState(true);
  const [providerId, setProviderId] = useState("");
  const [date, setDate] = useState(todayISO());
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [slotsError, setSlotsError] = useState("");
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [reason, setReason] = useState("");
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await getAllAvailability();
        setAvailability(data.data || []);
      } catch {
        toast.error("Couldn't load instructors");
      } finally {
        setLoadingProviders(false);
      }
    };
    load();
  }, []);

  const providers = useMemo(() => {
    const map = new Map();
    availability.forEach((slot) => {
      if (slot.providerId?._id) {
        map.set(slot.providerId._id, slot.providerId);
      }
    });
    return Array.from(map.values());
  }, [availability]);

  useEffect(() => {
    if (!providerId || !date) {
      setSlots([]);
      return;
    }

    const load = async () => {
      setLoadingSlots(true);
      setSlotsError("");
      setSelectedSlot(null);
      try {
        const { data } = await getAvailableSlots(providerId, date);
        setSlots(data.slots || []);
      } catch (err) {
        setSlots([]);
        setSlotsError(
          err.response?.data?.message || "No availability for this day"
        );
      } finally {
        setLoadingSlots(false);
      }
    };
    load();
  }, [providerId, date]);

  const handleBook = async (e) => {
    e.preventDefault();
    if (!selectedSlot) return;

    setBooking(true);
    try {
      await bookAppointment({
        providerId,
        appointmentDate: date,
        startTime: selectedSlot.startTime,
        reason,
      });
      toast.success("Appointment booked");
      setSelectedSlot(null);
      setReason("");
      // refresh slots so the booked one disappears
      const { data } = await getAvailableSlots(providerId, date);
      setSlots(data.slots || []);
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't book that slot");
    } finally {
      setBooking(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
        Book a class
      </p>
      <h1 className="mt-2 font-display text-4xl text-[var(--ink)]">
        Find your class
      </h1>

      {loadingProviders ? (
        <Loader label="Loading instructors" />
      ) : providers.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-[var(--border)] p-8 text-center text-[var(--muted)]">
          No instructors have opened their schedule yet. Check back soon.
        </div>
      ) : (
        <div className="mt-8 space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
                Instructor
              </span>
              <select
                value={providerId}
                onChange={(e) => setProviderId(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[var(--ink)] outline-none focus:border-[var(--primary)]"
              >
                <option value="">Select an instructor</option>
                {providers.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
                Date
              </span>
              <input
                type="date"
                min={todayISO()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-[var(--ink)] outline-none focus:border-[var(--primary)]"
              />
            </label>
          </div>

          {providerId && (
            <div>
              <span className="mb-2 block text-sm font-medium text-[var(--ink)]">
                Available slots
              </span>

              {loadingSlots && <Loader label="Checking availability" />}

              {!loadingSlots && slotsError && (
                <p className="rounded-xl bg-[var(--danger-bg)] px-4 py-3 text-sm text-[var(--danger)]">
                  {slotsError}
                </p>
              )}

              {!loadingSlots && !slotsError && slots.length === 0 && (
                <p className="rounded-xl bg-[var(--sky)] px-4 py-3 text-sm text-[var(--muted)]">
                  No open slots for this day.
                </p>
              )}

              {!loadingSlots && slots.length > 0 && (
                <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                  {slots.map((slot) => {
                    const active =
                      selectedSlot?.startTime === slot.startTime;
                    return (
                      <button
                        key={slot.startTime}
                        type="button"
                        onClick={() => setSelectedSlot(slot)}
                        className={`relative overflow-hidden rounded-lg border px-3 py-2.5 font-mono text-sm font-medium transition ${
                          active
                            ? "border-[var(--primary)] bg-[var(--primary)] text-white"
                            : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--primary)]"
                        }`}
                      >
                        {slot.startTime}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {selectedSlot && (
            <form
              onSubmit={handleBook}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <p className="font-mono text-sm text-[var(--muted)]">
                {date} · {selectedSlot.startTime}–{selectedSlot.endTime}
              </p>
              <label className="mt-4 block">
                <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
                  Anything Trupti should know
                </span>
                <textarea
                  required
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Injuries, experience level, or anything for Trupti to know"
                  className="w-full rounded-xl border border-[var(--border)] bg-[var(--paper)] px-4 py-2.5 text-[var(--ink)] outline-none focus:border-[var(--primary)]"
                />
              </label>
              <button
                type="submit"
                disabled={booking}
                className="mt-4 w-full rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)] disabled:opacity-60 sm:w-auto"
              >
                {booking ? "Reserving…" : "Reserve your mat"}
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
