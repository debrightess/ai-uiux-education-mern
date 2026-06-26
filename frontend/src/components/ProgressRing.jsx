export default function ProgressRing({ value = 0, label = 'Progress' }) {
  const safe = Math.min(100, Math.max(0, value));
  const circle = 2 * Math.PI * 42;
  const offset = circle - (safe / 100) * circle;

  return (
    <div className="flex items-center gap-5 rounded-3xl border border-white/70 bg-white/85 p-5 shadow-soft backdrop-blur-xl">
      <div className="relative h-28 w-28">
        <svg className="h-28 w-28 -rotate-90">
          <circle cx="56" cy="56" r="42" stroke="currentColor" className="text-slate-200" strokeWidth="12" fill="none" />
          <circle cx="56" cy="56" r="42" stroke="currentColor" className="text-violet-600" strokeWidth="12" fill="none" strokeLinecap="round" strokeDasharray={circle} strokeDashoffset={offset} />
        </svg>
        <div className="absolute inset-0 grid place-items-center text-2xl font-black text-slate-950">{safe}%</div>
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-500">{label}</p>
        <h3 className="text-xl font-black">Learning completion</h3>
        <p className="mt-1 text-sm text-slate-500">Keep learning to improve your UI/UX skills.</p>
      </div>
    </div>
  );
}
