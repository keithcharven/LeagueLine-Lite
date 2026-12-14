import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { parseApiError } from '../api/client';
import AuthShell from '../components/AuthShell';

const ROLES = [
  { value: 'TEAM_MANAGER', label: 'Team Manager', desc: 'Join leagues' },
  { value: 'ORGANIZER', label: 'Organizer', desc: 'Run tournaments' },
  { value: 'FAN', label: 'Fan', desc: 'Follow standings' },
];

export default function RegisterPage() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'TEAM_MANAGER' });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  if (isAuthenticated && !submitting) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    try {
      await register(form);
      navigate('/', { replace: true });
    } catch (err) {
      const parsed = parseApiError(err);
      setError(parsed.message);
      setFieldErrors(parsed.fieldErrors);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
    'w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none';

  return (
    <AuthShell
      eyebrow="Create account"
      title="Join LeagueLine Lite"
      subtitle="Pick a role to get started."
    >
      {error && (
        <div className="mt-4 rounded-lg border border-rose-500/40 bg-rose-950/40 px-3.5 py-2.5 text-sm text-rose-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">Full Name</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Keith Canada"
            className={inputClass}
          />
          {fieldErrors.name && <p className="mt-1 text-xs text-rose-400">{fieldErrors.name}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">Email</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className={inputClass}
          />
          {fieldErrors.email && <p className="mt-1 text-xs text-rose-400">{fieldErrors.email}</p>}
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">Password</label>
          <input
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            placeholder="Minimum 6 characters"
            className={inputClass}
          />
          {fieldErrors.password && <p className="mt-1 text-xs text-rose-400">{fieldErrors.password}</p>}
        </div>

        <div>
<<<<<<< HEAD
          <label className="mb-1 block text-xs font-medium text-slate-300">I am a...</label>
          <div className="grid grid-cols-3 gap-2">
            {ROLES.map((role) => (
              <button
                key={role.value}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, role: role.value }))}
                className={`rounded-lg border px-2 py-3 text-center transition ${
                  form.role === role.value
                    ? 'border-blue-500 bg-blue-500/15 text-white'
                    : 'border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500'
                }`}
              >
                <p className="text-sm font-semibold">{role.label}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{role.desc}</p>
              </button>
            ))}
          </div>
=======
          <label className="mb-1 block text-xs font-medium text-slate-300">Account Role</label>
          <select
            name="role"
            value={form.role}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
          >
            <option value="TEAM_MANAGER">Team Manager</option>
            <option value="ORGANIZER">Organizer</option>
          </select>
>>>>>>> origin/main
          {fieldErrors.role && <p className="mt-1 text-xs text-rose-400">{fieldErrors.role}</p>}
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
        >
          {submitting ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <p className="mt-6 text-center text-xs text-slate-400">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-blue-400 hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}