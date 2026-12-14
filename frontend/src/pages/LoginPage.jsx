import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { parseApiError } from '../api/client';
import AuthShell from '../components/AuthShell';

export default function LoginPage() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  if (isAuthenticated && !submitting) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await login(email, password);
      navigate('/', { replace: true });
    } catch (err) {
      setError(parseApiError(err).message);
    } finally {
      setSubmitting(false);
    }
  };

  const inputClass =
<<<<<<< HEAD
    'w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-sm text-white focus:border-blue-500 focus:outline-none';
=======
    'w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none';

  return (
    <div className="mx-auto max-w-md rounded-xl border border-slate-800 bg-slate-900 p-7 shadow-xl">
      <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
        Role-Based Access
      </p>
      <h1 className="mt-1 text-2xl font-extrabold text-white">Sign in to LeagueLine Lite</h1>
      <p className="mt-1 text-sm text-slate-400">
        Organizers manage leagues, and Team Managers request to join them.
      </p>
>>>>>>> origin/main

  return (
    <AuthShell
      eyebrow="Welcome back"
      title="Sign in"
      subtitle="Sign in to browse leagues, manage teams and follow standings."
    >
      {error && (
        <div className="mt-4 rounded-lg border border-rose-500/40 bg-rose-950/40 px-3.5 py-2.5 text-sm text-rose-300">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className={inputClass}
          />
        </div>

        <div>
          <label className="mb-1 block text-xs font-medium text-slate-300">Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className={inputClass}
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
        >
          {submitting ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

<<<<<<< HEAD
      <p className="mt-6 text-center text-xs text-slate-400">
        New here?{' '}
=======
      <p className="mt-5 text-center text-xs text-slate-400">
        Don&apos;t have an account?{' '}
>>>>>>> origin/main
        <Link to="/register" className="font-semibold text-blue-400 hover:underline">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}