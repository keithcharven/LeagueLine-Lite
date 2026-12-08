const STYLES = {
  OPEN: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  ONGOING: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  COMPLETED: 'bg-slate-700/60 text-slate-300 border-slate-600/50',
};

export default function StatusBadge({ status }) {
  const style = STYLES[status] || STYLES.COMPLETED;
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold tracking-wide ${style}`}>
      {status}
    </span>
  );
}