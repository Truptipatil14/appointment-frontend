import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useAuth } from "../../context/AuthContext";
import {
  getAvailabilityByProvider,
  createAvailability,
  updateAvailability,
  deleteAvailability,
} from "../../services/availabilityService";
import Loader from "../../components/Loader";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

const emptyForm = {
  dayOfWeek: "Monday",
  startTime: "09:00",
  endTime: "17:00",
  slotDuration: 30,
};

export default function Availability() {
  const { user } = useAuth();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    try {
      const { data } = await getAvailabilityByProvider(user._id);
      setItems(data.data || []);
    } catch {
      toast.error("Couldn't load your schedule");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: name === "slotDuration" ? Number(value) : value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createAvailability({
        providerId: user._id,
        ...form,
        isAvailable: true,
      });
      toast.success("Availability added");
      setForm(emptyForm);
      load();
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't save that");
    } finally {
      setSaving(false);
    }
  };

  const toggleActive = async (item) => {
    try {
      await updateAvailability(item._id, { isAvailable: !item.isAvailable });
      setItems((prev) =>
        prev.map((i) =>
          i._id === item._id ? { ...i, isAvailable: !i.isAvailable } : i
        )
      );
    } catch {
      toast.error("Couldn't update");
    }
  };

  const remove = async (id) => {
    try {
      await deleteAvailability(id);
      setItems((prev) => prev.filter((i) => i._id !== id));
      toast.success("Removed");
    } catch {
      toast.error("Couldn't remove");
    }
  };

  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
        Instructor settings
      </p>
      <h1 className="mt-2 font-display text-4xl text-[var(--ink)]">
        Weekly class schedule
      </h1>
      <p className="mt-2 text-[var(--muted)]">
        Add the hours you teach each day — Trupti Yoga splits them into bookable
        class slots automatically.
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-8 grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:grid-cols-4"
      >
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
            Day
          </span>
          <select
            name="dayOfWeek"
            value={form.dayOfWeek}
            onChange={handleChange}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--paper)] px-3 py-2.5 text-[var(--ink)] outline-none focus:border-[var(--primary)]"
          >
            {DAYS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
            Start
          </span>
          <input
            type="time"
            name="startTime"
            value={form.startTime}
            onChange={handleChange}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--paper)] px-3 py-2.5 text-[var(--ink)] outline-none focus:border-[var(--primary)]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
            End
          </span>
          <input
            type="time"
            name="endTime"
            value={form.endTime}
            onChange={handleChange}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--paper)] px-3 py-2.5 text-[var(--ink)] outline-none focus:border-[var(--primary)]"
          />
        </label>

        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-[var(--ink)]">
            Slot (min)
          </span>
          <input
            type="number"
            name="slotDuration"
            min={5}
            step={5}
            value={form.slotDuration}
            onChange={handleChange}
            className="w-full rounded-xl border border-[var(--border)] bg-[var(--paper)] px-3 py-2.5 text-[var(--ink)] outline-none focus:border-[var(--primary)]"
          />
        </label>

        <button
          type="submit"
          disabled={saving}
          className="sm:col-span-4 rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)] disabled:opacity-60"
        >
          {saving ? "Adding…" : "Add availability"}
        </button>
      </form>

      {loading ? (
        <Loader label="Loading your schedule" />
      ) : items.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-[var(--border)] p-8 text-center text-[var(--muted)]">
          No teaching hours set yet — add your first block above.
        </div>
      ) : (
        <ul className="mt-8 space-y-2">
          {items.map((item) => (
            <li
              key={item._id}
              className="flex items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] px-5 py-3.5"
            >
              <div>
                <p className="font-medium text-[var(--ink)]">
                  {item.dayOfWeek}
                </p>
                <p className="font-mono text-sm text-[var(--muted)]">
                  {item.startTime}–{item.endTime} · {item.slotDuration}m slots
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleActive(item)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                    item.isAvailable
                      ? "bg-[var(--success-bg)] text-[var(--success)]"
                      : "bg-[var(--sky)] text-[var(--muted)]"
                  }`}
                >
                  {item.isAvailable ? "Active" : "Paused"}
                </button>
                <button
                  onClick={() => remove(item._id)}
                  className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs font-semibold text-[var(--danger)] transition hover:border-[var(--danger)]"
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
