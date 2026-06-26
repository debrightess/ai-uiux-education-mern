import { ArrowRight, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function LessonCard({ lesson }) {
  return (
    <Link to={`/lessons/${lesson.slug}`} className="group block overflow-hidden rounded-3xl border border-white/70 bg-white/85 shadow-soft backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-2xl">
      <div className={`h-28 bg-gradient-to-br ${lesson.accent || 'from-violet-500 to-indigo-600'} p-5 text-white`}>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/75">{lesson.category}</p>
        <h3 className="mt-2 line-clamp-2 text-xl font-black">{lesson.title}</h3>
      </div>
      <div className="p-5">
        <p className="line-clamp-3 min-h-[72px] text-sm leading-6 text-slate-600">{lesson.summary}</p>
        <div className="mt-5 flex items-center justify-between">
          <span className="flex items-center gap-2 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-bold text-slate-600"><Clock3 size={14} />{lesson.duration}</span>
          <span className="flex items-center gap-1 text-sm font-bold text-violet-700">Start <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
        </div>
      </div>
    </Link>
  );
}
