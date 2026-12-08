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
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-sm font-black">
                LL
              </span>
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