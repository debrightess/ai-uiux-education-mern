export default function StatCard({ title, value, subtitle, icon: Icon }) {
  return (
    <div className="rounded-3xl border border-white/70 bg-white/80 p-5 shadow-soft backdrop-blur-xl">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <h3 className="mt-2 text-3xl font-black text-slate-950">{value}</h3>
          {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
        </div>
        {Icon && <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700"><Icon size={22} /></div>}
      </div>
    </div>
  );
}
