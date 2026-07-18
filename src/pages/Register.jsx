import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { Field } from "./Login";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await register(
        form.name,
        form.email,
        form.password,
        form.role
      );
      toast.success(`Account created — welcome, ${user.name.split(" ")[0]}`);
      navigate(user.role === "admin" ? "/provider/availability" : "/book");
    } catch (err) {
      toast.error(err.response?.data?.message || "Couldn't create account");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[calc(100vh-73px)] max-w-md flex-col justify-center px-6 py-16">
      <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[var(--primary)]">
        Get started
      </p>
      <h1 className="mt-2 font-display text-4xl text-[var(--ink)]">
        Create an account
      </h1>

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <Field
          label="Full name"
          name="name"
          value={form.name}
          onChange={handleChange}
        />
        <Field
          label="Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
        />
        <Field
          label="Password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          minLength={6}
        />

        <fieldset>
          <legend className="mb-1.5 text-sm font-medium text-[var(--ink)]">
            I'm signing up as
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <RoleOption
              value="user"
              current={form.role}
              label="Student"
              hint="Book classes"
              onSelect={(role) => setForm({ ...form, role })}
            />
            <RoleOption
              value="admin"
              current={form.role}
              label="Instructor"
              hint="Manage the schedule"
              onSelect={(role) => setForm({ ...form, role })}
            />
          </div>
        </fieldset>

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[var(--primary-dark)] disabled:opacity-60"
        >
          {loading ? "Creating account…" : "Create account"}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-[var(--muted)]">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-[var(--primary)]">
          Log in
        </Link>
      </p>
    </div>
  );
}

function RoleOption({ value, current, label, hint, onSelect }) {
  const active = current === value;
  return (
    <button
      type="button"
      onClick={() => onSelect(value)}
      className={`rounded-xl border px-4 py-3 text-left transition ${
        active
          ? "border-[var(--primary)] bg-[var(--sky)]"
          : "border-[var(--border)] hover:border-[var(--sky-deep)]"
      }`}
    >
      <span className="block text-sm font-semibold text-[var(--ink)]">
        {label}
      </span>
      <span className="block text-xs text-[var(--muted)]">{hint}</span>
    </button>
  );
}
