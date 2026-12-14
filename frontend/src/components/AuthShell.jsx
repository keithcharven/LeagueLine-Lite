const ROLES = [
  ['Organizers', 'Publish leagues and approve teams'],
  ['Team Managers', 'Find leagues and request a slot'],
  ['Fans', 'Follow tournaments and standings'],
];

function Crest({ className }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        d="M16 1 29 6v10c0 8-5.5 12.5-13 15C8.5 28.5 3 24 3 16V6Z"
        fill="#1d4ed8"
        stroke="#fbbf24"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path d="M11 9h10v4a5 5 0 0 1-10 0Z" fill="#fbbf24" />
      <path
        d="M11 10H8.5c0 3 1.5 4.5 3.5 4.5M21 10h2.5c0 3-1.5 4.5-3.5 4.5"
        fill="none"
        stroke="#fbbf24"
        strokeWidth="1.5"
      />
      <path d="M15 17.5h2V21h3v2.5h-8V21h3Z" fill="#fbbf24" />
    </svg>
  );
}

export default function AuthShell({ eyebrow, title, subtitle, children }) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#1e3a8a_0%,#0f172a_45%,#020617_100%)] px-4 py-10 text-slate-100">
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[32px] border-amber-400/10" />
      <div className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full border-[40px] border-blue-400/10" />
      <div className="absolute -bottom-20 right-10 h-56 w-56 rounded-full border-[22px] border-blue-400/5" />

      <div className="relative w-full max-w-md">
        <div className="flex items-center justify-center gap-3">
          <Crest className="h-12 w-12" />
          <span className="text-2xl font-extrabold tracking-tight text-white">
            LeagueLine <span className="text-blue-300">Lite</span>
          </span>
        </div>

        <h2 className="mt-5 text-center text-2xl font-extrabold text-white">
          Run the tournament. <span className="text-amber-300">Fill the bracket.</span>
        </h2>

        <div className="mt-6 rounded-2xl border border-slate-700/60 bg-slate-950/70 p-8 shadow-2xl shadow-blue-950/40 backdrop-blur">
          <div className="h-1 w-12 rounded-full bg-amber-400" />
          <p className="mt-4 text-xs font-semibold uppercase tracking-widest text-blue-400">
            {eyebrow}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold text-white">{title}</h1>
          <p className="mt-1 text-sm text-slate-400">{subtitle}</p>

          {children}
        </div>

        <ul className="mt-6 space-y-2">
          {ROLES.map(([head, body]) => (
            <li key={head} className="flex items-center justify-center gap-2 text-xs text-slate-400">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
              <span>
                <span className="font-semibold text-slate-200">{head}</span> · {body}
              </span>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-center text-[11px] text-slate-500">
          Esports Tournament Hub · Built by Charven
        </p>
      </div>
    </div>
  );
}