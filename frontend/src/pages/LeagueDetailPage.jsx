import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import {
  approveTeam,
  deleteLeague,
  deleteTeam,
  fetchLeagueById,
  recordResult,
  registerTeam,
  rejectTeam,
} from '../api/leagueApi';
import { parseApiError } from '../api/client';
import { useAuth } from '../context/AuthContext';
import { useBookmarks } from '../context/BookmarkContext';
import StandingsTable from '../components/StandingsTable';
import StatusBadge from '../components/StatusBadge';

const TEAM_STATUS_COLORS = {
  APPROVED: 'text-emerald-300',
  PENDING: 'text-amber-300',
  REJECTED: 'text-rose-300',
};

const FIELDS = [
  { key: 'name', label: 'Team Name', placeholder: 'e.g. Cebu Cyberwolves' },
  { key: 'tag', label: 'Team Tag (2–10 chars)', placeholder: 'e.g. CCW' },
  { key: 'captainName', label: 'Captain Name', placeholder: 'e.g. J. Dela Cruz' },
];

const withTeams = (league, teams) => ({
  ...league,
  teams,
  teamCount: teams.filter((t) => t.status === 'APPROVED').length,
});

export default function LeagueDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isOrganizer } = useAuth();
  const { isSaved, toggleSave } = useBookmarks();

  const [league, setLeague] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [teamForm, setTeamForm] = useState({ name: '', tag: '', captainName: '' });
  const [submittingTeam, setSubmittingTeam] = useState(false);
  const [teamNotice, setTeamNotice] = useState(null);
  const [teamError, setTeamError] = useState(null);
  const [teamFieldErrors, setTeamFieldErrors] = useState({});

  useEffect(() => {
    const controller = new AbortController();

    async function loadDetail() {
      setLoading(true);
      setError(null);
      try {
        setLeague(await fetchLeagueById(id, controller.signal));
      } catch (err) {
        const parsed = parseApiError(err);
        if (!parsed.canceled) setError(parsed.message);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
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
    setTeamNotice(null);
    setTeamError(null);
    setTeamFieldErrors({});

    try {
      const created = await registerTeam(league.id, teamForm);
      setLeague((prev) => withTeams(prev, [...prev.teams, created]));
      setTeamForm({ name: '', tag: '', captainName: '' });
      setTeamNotice('Request submitted! Your team is PENDING until an Organizer approves it.');
    } catch (err) {
      const parsed = parseApiError(err);
      setTeamError(parsed.message);
      setTeamFieldErrors(parsed.fieldErrors);
    } finally {
      setSubmittingTeam(false);
    }
  };

  const handleReview = async (teamId, action) => {
    setTeamError(null);
    try {
      const updated = await action(teamId);
      setLeague((prev) =>
        withTeams(prev, prev.teams.map((t) => (t.id === teamId ? updated : t)))
      );
    } catch (err) {
      setTeamError(parseApiError(err).message);
    }
  };

  const handleRemoveTeam = async (teamId) => {
    setTeamError(null);
    try {
      await deleteTeam(teamId);
      setLeague((prev) => withTeams(prev, prev.teams.filter((t) => t.id !== teamId)));
    } catch (err) {
      setTeamError(parseApiError(err).message);
    }
  };

  if (loading) {
    return <div className="h-64 animate-pulse rounded-xl border border-slate-800 bg-slate-900" />;
  }

  if (error || !league) {
    return (
      <div className="mx-auto max-w-lg rounded-xl border border-rose-500/40 bg-slate-900 p-8 text-center">
        <h2 className="text-xl font-bold text-white">Unable to Load League</h2>
        <p className="mt-2 text-sm text-rose-300">{error || 'League not found.'}</p>
        <Link to="/" className="mt-5 inline-block rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white">
          Back to Directory
        </Link>
      </div>
    );
  }

  const saved = isSaved(league.id);
  const isManager = user?.role === 'TEAM_MANAGER';
  const teams = (league.teams || []).filter(
    (t) => isOrganizer || isManager || t.status === 'APPROVED'
  );
  const button = 'rounded-md border px-2.5 py-1 text-xs font-medium';

  return (
    <div className="space-y-8">
      <Link to="/" className="inline-flex items-center text-sm font-medium text-slate-400 hover:text-blue-400">
        ← Back to Leagues
      </Link>

      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
          <div>
            <div className="flex items-center gap-3">
              <StatusBadge status={league.status} />
              <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">{league.game}</span>
            </div>
            <h1 className="mt-2 text-3xl font-extrabold text-white">{league.name}</h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-400">
              {league.description || 'No description provided.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={!user}
              onClick={() => toggleSave(league.id)}
              className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-sm font-medium text-slate-300"
            >
              {saved ? '★ Saved' : '☆ Save'}
            </button>

            {isOrganizer && (
              <>
                <Link
                  to={`/leagues/${league.id}/edit`}
                  className="rounded-lg border border-slate-700 bg-slate-800 px-3.5 py-2 text-sm font-semibold text-white"
                >
                  Edit League
                </Link>
                <button
                  type="button"
                  disabled={deleting}
                  onClick={handleDeleteLeague}
                  className="rounded-lg bg-rose-600/90 px-3.5 py-2 text-sm font-semibold text-white disabled:opacity-50"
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
            <p className="text-xs text-slate-500">Approved Teams</p>
            <p className="text-lg font-bold text-white">{league.teamCount} / {league.maxTeams}</p>
          </div>
          <div>
            <p className="text-xs text-slate-500">Start Date</p>
            <p className="text-lg font-bold text-white">{league.startDate}</p>
          </div>
        </div>
      </div>

      {isOrganizer && teamError && <p className="text-sm text-rose-300">{teamError}</p>}

      <StandingsTable
        teams={teams}
        isOrganizer={isOrganizer}
        onResult={(teamId, won) => handleReview(teamId, () => recordResult(teamId, won))}
      />

      <div className="grid gap-6 lg:grid-cols-5">
        <div className={`rounded-xl border border-slate-800 bg-slate-900 p-6 ${isManager ? 'lg:col-span-3' : 'lg:col-span-5'}`}>
          <h2 className="text-lg font-bold text-white">
            {isOrganizer || isManager ? 'Team Registrations' : 'Participating Teams'} ({teams.length})
          </h2>

          {teams.length === 0 ? (
            <p className="mt-4 text-sm text-slate-400">No teams to show yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-slate-800">
              {teams.map((team) => (
                <li key={team.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-12 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-500/10 text-xs font-extrabold text-blue-300">
                      {team.tag}
                    </span>
                    <div>
                      <p className="font-semibold text-white">{team.name}</p>
                      <p className="text-xs text-slate-400">Captain: {team.captainName}</p>
                      <p className={`text-xs font-semibold ${TEAM_STATUS_COLORS[team.status]}`}>{team.status}</p>
                    </div>
                  </div>

                  {isOrganizer && (
                    <div className="flex gap-2">
                      {team.status !== 'APPROVED' && (
                        <button type="button" onClick={() => handleReview(team.id, approveTeam)}
                          className={`${button} border-emerald-500/30 text-emerald-300`}>
                          Approve
                        </button>
                      )}
                      {team.status !== 'REJECTED' && (
                        <button type="button" onClick={() => handleReview(team.id, rejectTeam)}
                          className={`${button} border-amber-500/30 text-amber-300`}>
                          Reject
                        </button>
                      )}
                      <button type="button" onClick={() => handleRemoveTeam(team.id)}
                        className={`${button} border-rose-500/30 text-rose-300`}>
                        Remove
                      </button>
                    </div>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>

        {isManager && (
          <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 lg:col-span-2">
            <h2 className="text-lg font-bold text-white">Register a Team</h2>
            <p className="mt-1 text-xs text-slate-400">New teams need Organizer approval to join.</p>

            {teamNotice && <p className="mt-4 text-xs text-amber-300">{teamNotice}</p>}

            <form onSubmit={handleRegisterTeam} noValidate className="mt-4 space-y-4">
              {FIELDS.map(({ key, label, placeholder }) => (
                <div key={key}>
                  <label className="mb-1 block text-xs font-medium text-slate-300">{label}</label>
                  <input
                    type="text"
                    value={teamForm[key]}
                    placeholder={placeholder}
                    onChange={(e) => {
                      const value = key === 'tag' ? e.target.value.toUpperCase() : e.target.value;
                      setTeamForm((prev) => ({ ...prev, [key]: value }));
                    }}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
                  />
                  {teamFieldErrors[key] && <p className="mt-1 text-xs text-rose-400">{teamFieldErrors[key]}</p>}
                </div>
              ))}

              {teamError && (
                <div className="rounded-lg border border-rose-500/40 bg-rose-950/40 px-3 py-2.5 text-xs text-rose-300">
                  {teamError}
                </div>
              )}

              <button
                type="submit"
                disabled={submittingTeam}
                className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-500 disabled:opacity-50"
              >
                {submittingTeam ? 'Submitting...' : 'Request to Join'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}