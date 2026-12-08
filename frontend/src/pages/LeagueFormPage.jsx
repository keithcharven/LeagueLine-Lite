import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import { createLeague, fetchLeagueById, updateLeague } from '../api/leagueApi';
import { parseApiError } from '../api/client';

const INITIAL_FORM = {
  name: '',
  game: 'Mobile Legends: Bang Bang',
  status: 'OPEN',
  maxTeams: 8,
  prizePool: '15,000',
  startDate: '2026-12-20',
  description: '',
};

export default function LeagueFormPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const [form, setForm] = useState(INITIAL_FORM);
  const [loadingInitial, setLoadingInitial] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [fieldErrors, setFieldErrors] = useState({});

  useEffect(() => {
    if (!isEditMode) return;

    const controller = new AbortController();
    async function loadLeague() {
      setLoadingInitial(true);
      try {
        const data = await fetchLeagueById(id, controller.signal);
        setForm({
          name: data.name || '',
          game: data.game || 'Mobile Legends: Bang Bang',
          status: data.status || 'OPEN',
          maxTeams: data.maxTeams ?? 8,
          prizePool: (data.prizePool || '').replace(/^PHP\s*/i, ''),
          startDate: data.startDate || '',
          description: data.description || '',
        });
      } catch (err) {
        const parsed = parseApiError(err);
        if (!parsed.canceled) setError(parsed.message);
      } finally {
        if (!controller.signal.aborted) setLoadingInitial(false);
      }
    }

    loadLeague();
    return () => controller.abort();
  }, [id, isEditMode]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    setFieldErrors({});

    const amount = form.prizePool.trim().replace(/^PHP\s*/i, '');
    const payload = {
      ...form,
      maxTeams: form.maxTeams === '' ? null : Number(form.maxTeams),
      prizePool: amount ? `PHP ${amount}` : '',
    };

    try {
      const saved = isEditMode
        ? await updateLeague(id, payload)
        : await createLeague(payload);
      navigate(`/leagues/${saved.id}`);
    } catch (err) {
      const parsed = parseApiError(err);
      setError(parsed.message);
      setFieldErrors(parsed.fieldErrors);
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingInitial) {
    return <div className="mx-auto h-96 max-w-2xl animate-pulse rounded-xl bg-slate-900" />;
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link to={isEditMode ? `/leagues/${id}` : '/'} className="text-sm font-medium text-slate-400 hover:text-blue-400">
        ← Cancel &amp; Go Back
      </Link>

      <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-xl">
        <h1 className="text-2xl font-extrabold text-white">
          {isEditMode ? 'Edit League' : 'Create New League'}
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          Protected Organizer route backed by Spring Boot validation and Supabase PostgreSQL.
        </p>

        {error && (
          <div className="mt-4 rounded-lg border border-rose-500/40 bg-rose-950/40 px-4 py-3 text-sm text-rose-300">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300">
              League Name
            </label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g. CIT-U Esports Invitational"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
            {fieldErrors.name && <p className="mt-1 text-xs text-rose-400">{fieldErrors.name}</p>}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                Game Title
              </label>
              <select
                name="game"
                value={form.game}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="Mobile Legends: Bang Bang">Mobile Legends: Bang Bang</option>
                <option value="VALORANT">VALORANT</option>
                <option value="Dota 2">Dota 2</option>
              </select>
              {fieldErrors.game && <p className="mt-1 text-xs text-rose-400">{fieldErrors.game}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                Status
              </label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              >
                <option value="OPEN">OPEN</option>
                <option value="ONGOING">ONGOING</option>
                <option value="COMPLETED">COMPLETED</option>
              </select>
              {fieldErrors.status && <p className="mt-1 text-xs text-rose-400">{fieldErrors.status}</p>}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                Max Teams
              </label>
              <input
                type="number"
                name="maxTeams"
                value={form.maxTeams}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
              {fieldErrors.maxTeams && <p className="mt-1 text-xs text-rose-400">{fieldErrors.maxTeams}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                Prize Pool
              </label>
              <div className="flex items-center overflow-hidden rounded-lg border border-slate-700 bg-slate-950 focus-within:border-blue-500">
                <span className="select-none border-r border-slate-800 bg-slate-900 px-3 py-2 text-sm font-semibold text-blue-400">
                  PHP
                </span>
                <input
                  name="prizePool"
                  value={form.prizePool}
                  onChange={handleChange}
                  placeholder="20,000"
                  className="w-full bg-transparent px-3 py-2 text-sm text-white focus:outline-none"
                />
              </div>
              {fieldErrors.prizePool && <p className="mt-1 text-xs text-rose-400">{fieldErrors.prizePool}</p>}
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={form.startDate}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
              />
              {fieldErrors.startDate && <p className="mt-1 text-xs text-rose-400">{fieldErrors.startDate}</p>}
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-300">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              value={form.description}
              onChange={handleChange}
              placeholder="Tournament format, rules, or schedule highlights..."
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-500 focus:outline-none"
            />
            {fieldErrors.description && <p className="mt-1 text-xs text-rose-400">{fieldErrors.description}</p>}
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
          >
            {submitting
              ? 'Saving...'
              : isEditMode
                ? 'Save Changes'
                : 'Publish League'}
          </button>
        </form>
      </div>
    </div>
  );
}