import { Link, Navigate, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, requiredRole }) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  if (requiredRole && user.role !== requiredRole) {
    return (
      <div className="mx-auto max-w-lg rounded-xl border border-amber-500/30 bg-slate-900 p-8 text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
          403 · Access Restricted
        </p>
        <h2 className="mt-2 text-2xl font-bold text-white">Organizer Role Required</h2>
        <p className="mt-2 text-sm text-slate-400">
          You are currently signed in as <span className="font-semibold text-slate-200">{user.role}</span>.
          Sign in with an Organizer account to create or edit leagues.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link
            to="/"
            className="rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800"
          >
            Back to Leagues
          </Link>
          <Link
            to="/login"
            className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
          >
            Switch Account
          </Link>
        </div>
      </div>
    );
  }

  return children;
}