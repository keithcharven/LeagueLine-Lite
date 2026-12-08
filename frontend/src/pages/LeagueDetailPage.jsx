import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import {
  deleteLeague,
  deleteTeam,
  fetchLeagueById,
  registerTeam,
} from '../api/leagueApi';
import { parseApiError } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import StatusBadge from '../components/StatusBadge';

export default function LeagueDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isOrganizer } = useAuth();
  const { isSaved, toggleSave } = useBookmarks();

  const [league, setLeague] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  // Team registration form state
  const [teamForm, setTeamForm] = useState({ name: '', tag: '', captainName: '' });
  const [submittingTeam, setSubmittingTeam] = useState(false);
  const [teamError, setTeamError] = useState(null);
  const [teamFieldErrors, setTeamFieldErrors] = useState({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadDetail() {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchLeagueById(id, controller.signal);
        setLeague(data);
      } catch (err) {
        const parsed = parseApiError(err);
        if (!parsed.canceled) {
          setError(parsed.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadDetail();
    return () => controller.abort();
  }, [id]);

  const handleDeleteLeague = async () => {
    if (!window.confirm(`Delete "${league.name}" and all registered teams?`)) return;
    setDeleting(true);
    try {
      await deleteLeague(league.id);
      navigate('/', { replace: true });
    } catch (err) {
      setError(parseApiError(err).message);
      setDeleting(false);
    }
  };

  const handleRegisterTeam = async (e) => {
    e.preventDefault();
    setSubmittingTeam(true);
    setTeamError(null);
    setTeamFieldErrors({});

    try {
      const createdTeam = await registerTeam(league.id, teamForm);
      // Update local state immutably so UI re-renders immediately
      setLeague((prev) => ({
        ...prev,
        teamCount: prev.teamCount + 1,
        teams: [...(prev.teams || []), createdTeam],
      }));
      setTeamForm({ name: '', tag: '', captainName: '' });
    } catch (err) {
      const parsed = parseApiError(err);
      setTeamError(parsed.message);
      setTeamFieldErrors(parsed.fieldErrors);
    } finally {
      setSubmittingTeam(false);
    }
  };

  const handleRemoveTeam = async (teamId) => {
    try {
      await deleteTeam(teamId);
      setLeague((prev) => ({
        ...prev,
        teamCount: Math.max(0, prev.teamCount - 1),
        teams: (prev.teams || []).filter((t) => t.id !== teamId),
      }));
    } catch (err) {
      setTeamError(parseApiError(err).message);
    }
  };

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-44 animate-pulse rounded-xl border border-slate-800 bg-slate-900" />
        <div className="h-64 animate-pulse rounded-xl border border-slate-800 bg-slate-900" />
      </div>
    );
  }

  if (error || !league) {
    return (
      <div className="mx-auto max-w-lg rounded-xl border border-rose-500/40 bg-slate-900 p-8 text-center">
        <h2 className="text-xl font-bold text-white">Unable to Load League</h2>
        <p className="mt-2 text-sm text-rose-300">{error || 'League not found.'}</p>
        <Link
          to="/"
          className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-500"
        >
          Back to Directory
        </Link>
      </div>
    );
  }

  const saved = isSaved(league.id);
  const teams = league.teams || [];

  return (
    <div className="space-y-8">
      <Link to="/" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-blue-400">
        ← Back to Leagues
      </Link>

      {/* Header Card */}
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <StatusBadge status={league.status} />
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                {league.game}
              </span>
            </div>
            <h1 className="mt-2 text-3xl font-extrabold text-white">{league.name}</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              {league.description || 'No description provided.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => toggleSave(league.id)}
              className={`rounded-lg border px-3.5 py-2 text-sm font-medium transition ${
                saved
                  ? 'border-blue-500/50 bg-blue-500/20 text-blue-300'
                  : 'border-slate-700 bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {saved ? '★ Saved' : '☆ Save'}
            </button>

            {isOrganizer && (
              <>
                <Link
                  to={`/leagues/${league.id}/edit`}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-sm font-semibold text-white hover:bg-slate-700"
                >
                  Edit League
                </Link>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDeleteLeague}
                  className="rounded-lg bg-rose-600/90 px-3.5 py-2 text-sm font-semibold text-white hover:bg-rose-500 disabled:opacity-50"
                >
                  {deleting ? 'Deleting...' : 'Delete'}
                </button>
              </>
            )}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-800 pt-5 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-500">Prize Pool</p>
            <p className="text-lg font-bold text-white">{league.prizePool}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Registered Teams</p>
            <p className="text-lg font-bold text-white">
              {league.teamCount} / {league.maxTeams}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Start Date</p>
            <p className="text-lg font-bold text-white">{league.startDate}</p>
          </div>
        </div>
      </div>

      {/* Teams & Registration */}
      <div className="grid gap-6 lg:grid-cols-5">
        {/* Roster List */}
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 lg:col-span-3">
          <h2 className="text-lg font-bold text-white">
            Registered Teams ({teams.length})
          </h2>

          {teams.length === 0 ? (
            <p className="mt-4 text-sm text-slate-400">
              No teams registered yet. Be the first squad to join!
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-800">
              {teams.map((team) => (
                <li key={team.id} className="flex items-center justify-between py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-12 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-xs font-extrabold text-blue-300">
                      {team.tag}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{team.name}</p>
                      <p className="text-xs text-slate-400">Captain: {team.captainName}</p>
                    </div>
                  </div>

                  {isOrganizer && (
                    <button
                      type="button"
                      onClick={() => handleRemoveTeam(team.id)}
                      className="rounded-md border border-rose-500/30 px-2.5 py-1 text-xs font-medium text-rose-300 hover:bg-rose-500/10"
                    >
                      Remove
                    </button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Register Team Form */}
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 lg:col-span-2">
          <h2 className="text-lg font-bold text-white">Register a Team</h2>
          <p className="mt-1 text-xs text-slate-400">
            Submits a live <code className="text-blue-400">POST /api/leagues/{league.id}/teams</code> request to Spring Boot.
          </p>

          {teamError && (
            <div className="mt-4 rounded-lg border border-rose-500/40 bg-rose-950/40 px-3 py-2.5 text-xs text-rose-300">
              {teamError}
            </div>
          )}

          {/* noValidate lets Spring Boot @Valid errors show up cleanly in demo & Network tab */}
          <form onSubmit={handleRegisterTeam} noValidate className="mt-4 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Team Name</label>
              <input
                type="text"
                value={teamForm.name}
                onChange={(e) => setTeamForm((prev) => ({ ...prev, name: e.target.value }))}
                placeholder="e.g. Cebu Cyberwolves"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
              {teamFieldErrors.name && (
                <p className="mt-1 text-xs text-rose-400">{teamFieldErrors.name}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Team Tag (2–10 chars)</label>
              <input
                type="text"
                value={teamForm.tag}
                onChange={(e) => setTeamForm((prev) => ({ ...prev, tag: e.target.value.toUpperCase() }))}
                placeholder="e.g. CCW"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm uppercase text-white focus:border-blue-500 focus:outline-none"
              />
              {teamFieldErrors.tag && (
                <p className="mt-1 text-xs text-rose-400">{teamFieldErrors.tag}</p>
              )}
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-300">Captain Name</label>
              <input
                type="text"
                value={teamForm.captainName}
                onChange={(e) => setTeamForm((prev) => ({ ...prev, captainName: e.target.value }))}
                placeholder="e.g. J. Dela Cruz"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
              {teamFieldErrors.captainName && (
                <p className="mt-1 text-xs text-rose-400">{teamFieldErrors.captainName}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={submittingTeam}
              className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
            >
              {submittingTeam ? 'Registering...' : 'Register Team'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}