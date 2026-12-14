import { Link } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import StatusBadge from './StatusBadge';

export default function LeagueCard({ league }) {
  const { user } = useAuth();
  const { isSaved, toggleSave } = useBookmarks();
  const saved = isSaved(league.id);

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/80 p-5 shadow-lg transition hover:border-blue-500/50">
      <div>
        <div className="mb-3 flex items-start justify-between gap-2">
          <StatusBadge status={league.status} />
          <button
            type="button"
            disabled={!user}
            title={user ? '' : 'Sign in to save leagues'}
            onClick={() => toggleSave(league.id)}
            className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition disabled:cursor-not-allowed disabled:opacity-40 ${
              saved
                ? 'border-blue-500/50 bg-blue-500/20 text-blue-300'
                : 'border-slate-700 bg-slate-800/70 text-slate-400'
            }`}
          >
            {saved ? '★ Saved' : '☆ Save'}
          </button>
        </div>

        <p className="text-xs font-medium uppercase tracking-wider text-blue-400">{league.game}</p>
        <h3 className="mt-1 text-lg font-bold text-white">{league.name}</h3>
        <p className="mt-2 line-clamp-2 text-sm text-slate-400">
          {league.description || 'No description provided.'}
        </p>
      </div>

      <div className="mt-5 border-t border-slate-800 pt-4">
        <div className="mb-4 grid grid-cols-3 gap-2 text-xs">
          <div>
            <p className="text-slate-500">Prize Pool</p>
            <p className="font-semibold text-slate-200">{league.prizePool}</p>
          </div>
          <div>
            <p className="text-slate-500">Slots</p>
            <p className="font-semibold text-slate-200">{league.teamCount} / {league.maxTeams}</p>
          </div>
          <div>
            <p className="text-slate-500">Start Date</p>
            <p className="font-semibold text-slate-200">{league.startDate}</p>
          </div>
        </div>

        <Link
          to={`/leagues/${league.id}`}
          className="block w-full rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          {user?.role === 'FAN' ? 'View Details' : 'View Details & Roster'}
        </Link>
      </div>
    </article>
  );
}