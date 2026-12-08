export default function StandingsTable({ teams, isOrganizer, onResult }) {
  const ranked = teams
    .filter((t) => t.status === 'APPROVED')
    .sort((a, b) => b.wins - a.wins || a.losses - b.losses);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-lg font-bold text-white">Standings</h2>
      {ranked.map((team, index) => (
        <div key={team.id} className="mt-3 flex justify-between text-sm text-slate-200">
          <span>{index + 1}. {team.name}</span>
          <span>
            {team.wins}W - {team.losses}L
            {isOrganizer && (
              <>
                <button type="button" onClick={() => onResult(team.id, true)} className="ml-3 text-emerald-300">+Win</button>
                <button type="button" onClick={() => onResult(team.id, false)} className="ml-3 text-rose-300">+Loss</button>
              </>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}