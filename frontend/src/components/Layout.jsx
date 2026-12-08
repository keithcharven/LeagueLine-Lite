import { Link, NavLink, Outlet, useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';

export default function Layout() {
  const { user, isAuthenticated, isOrganizer, logout } = useAuth();
  const { savedIds } = useBookmarks();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-1.5 text-sm font-medium transition ${
      isActive
        ? 'bg-blue-600/20 text-blue-300 border border-blue-500/30'
        : 'text-slate-300 hover:bg-slate-800 hover:text-white'
    }`;

  return (
    <div className="flex min-h-screen flex-col bg-slate-950 text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5">
          <div className="flex items-center gap-6">
            <Link to="/" className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-white">
              <svg viewBox="0 0 32 32" className="h-9 w-9" aria-hidden="true">
                {/* shield */}
                <path
                  d="M16 1 29 6v10c0 8-5.5 12.5-13 15C8.5 28.5 3 24 3 16V6Z"
                  fill="#1d4ed8"
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                {/* trophy */}
                <path d="M11 9h10v4a5 5 0 0 1-10 0Z" fill="#fbbf24" />
                <path
                  d="M11 10H8.5c0 3 1.5 4.5 3.5 4.5M21 10h2.5c0 3-1.5 4.5-3.5 4.5"
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="1.5"
                />
                <path d="M15 17.5h2V21h3v2.5h-8V21h3Z" fill="#fbbf24" />
              </svg>
              <span>
                LeagueLine <span className="text-blue-400">Lite</span>
              </span>
            </Link>

            <nav className="flex items-center gap-2">
              <NavLink to="/" end className={navLinkClass}>
                Leagues
              </NavLink>
              {isOrganizer && (
                <NavLink to="/leagues/new" className={navLinkClass}>
                  + New League
                </NavLink>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs font-medium text-slate-300 sm:inline-flex">
              ★ Saved: <strong className="ml-1 text-blue-400">{savedIds.length}</strong>
            </span>

            {isAuthenticated ? (
              <div className="flex items-center gap-3">
                <div className="hidden text-right sm:block">
                  <p className="text-xs font-semibold text-white">{user.name}</p>
                  <p className="text-[11px] text-blue-400">{user.role}</p>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-slate-500 hover:bg-slate-800"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="rounded-lg border border-slate-700 px-3.5 py-1.5 text-sm font-medium text-slate-200 transition hover:bg-slate-800"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="rounded-lg bg-blue-600 px-3.5 py-1.5 text-sm font-semibold text-white transition hover:bg-blue-500"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
        <Outlet />
      </main>

      <footer className="border-t border-slate-900 py-5 text-center text-xs text-slate-500">
        LeagueLine Lite · Esports Tournament Hub · Built by Charven
      </footer>
    </div>
  );
}