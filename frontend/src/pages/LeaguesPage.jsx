import { useMemo, useState } from 'react';
import { Link } from 'react-router';
import { useLeagues } from '../hooks/useLeagues';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import LeagueCard from '../components/LeagueCard';

const GAMES = ['ALL', 'Mobile Legends: Bang Bang', 'VALORANT', 'Dota 2'];
const STATUSES = ['ALL', 'OPEN', 'ONGOING', 'COMPLETED'];

export default function LeaguesPage() {
  const { leagues, loading, error, refetch } = useLeagues();
  const { isOrganizer } = useAuth();
  const { savedIds } = useBookmarks();

  const [search, setSearch] = useState('');
  const [gameFilter, setGameFilter] = useState('ALL');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [onlySaved, setOnlySaved] = useState(false);

  const filteredLeagues = useMemo(() => {
    const query = search.trim().toLowerCase();
    return leagues.filter((league) => {
      const matchesSearch =
        !query ||
        league.name.toLowerCase().includes(query) ||
        league.game.toLowerCase().includes(query);
      const matchesGame = gameFilter === 'ALL' || league.game === gameFilter;
      const matchesStatus = statusFilter === 'ALL' || league.status === statusFilter;
      const matchesSaved = !onlySaved || savedIds.includes(league.id);
      return matchesSearch && matchesGame && matchesStatus && matchesSaved;
    });
  }, [leagues, search, gameFilter, statusFilter, onlySaved, savedIds]);

  return (
    <section className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-blue-400">
            Esports Tournament Directory
          </p>
          <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-white">
            Active &amp; Upcoming Leagues
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Browse campus tournaments, bookmark favorites, and register teams in real time.
          </p>
        </div>

        {isOrganizer && (
          <Link
            to="/leagues/new"
            className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500"
          >
            + Create League
          </Link>
        )}
      </div>

      {/* Filter Bar */}
      <div className="grid gap-3 rounded-xl border border-slate-800 bg-slate-900/70 p-4 md:grid-cols-4">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search league or game..."
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white placeholder-slate-500 focus:border-blue-500 focus:outline-none"
        />

        <select
          value={gameFilter}
          onChange={(e) => setGameFilter(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
        >
          {GAMES.map((game) => (
            <option key={game} value={game}>
              {game === 'ALL' ? 'All Games' : game}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
        >
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status === 'ALL' ? 'All Statuses' : status}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={() => setOnlySaved((prev) => !prev)}
          className={`rounded-lg border px-3 py-2 text-sm font-medium transition ${
            onlySaved
              ? 'border-blue-500 bg-blue-600/20 text-blue-300'
              : 'border-slate-700 bg-slate-950 text-slate-300 hover:border-slate-600'
          }`}
        >
          {onlySaved ? `★ Showing Saved (${savedIds.length})` : '☆ Filter Saved Only'}
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-60 animate-pulse rounded-xl border border-slate-800 bg-slate-900/60" />
          ))}
        </div>
      )}

      {/* Error State with Retry */}
      {!loading && error && (
        <div className="rounded-xl border border-rose-500/40 bg-rose-950/30 p-6 text-center">
          <p className="text-sm font-semibold text-rose-300">{error}</p>
          <button
            type="button"
            onClick={refetch}
            className="mt-4 rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-500"
          >
            Retry Connection
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredLeagues.length === 0 && (
        <div className="rounded-xl border border-slate-800 bg-slate-900/50 p-10 text-center">
          <p className="text-base font-semibold text-slate-200">No leagues match your filters.</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setGameFilter('ALL');
              setStatusFilter('ALL');
              setOnlySaved(false);
            }}
            className="mt-3 text-sm font-medium text-blue-400 hover:underline"
          >
            Reset all filters
          </button>
        </div>
      )}

      {/* Leagues Grid */}
      {!loading && !error && filteredLeagues.length > 0 && (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLeagues.map((league) => (
            <LeagueCard key={league.id} league={league} />
          ))}
        </div>
      )}
    </section>
  );
}