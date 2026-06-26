import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ClipboardCheck, Sparkles } from 'lucide-react';
import api from '../api/axios.js';

export default function LessonDetail() {
  const { slug } = useParams();
  const [data, setData] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    api.get(`/lessons/${slug}`).then((res) => setData(res.data));
  }, [slug]);

  const completeLesson = async () => {
    await api.post(`/lessons/${data.lesson._id}/complete`);
    setMessage('Lesson completed. You earned 15 points.');
  };

  if (!data) return <div className="rounded-3xl bg-white/80 p-8 font-bold">Loading lesson...</div>;
  const { lesson, quiz } = data;

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <article className="overflow-hidden rounded-[2rem] border border-white/70 bg-white/85 shadow-soft backdrop-blur-xl">
        <div className={`bg-gradient-to-br ${lesson.accent} p-8 text-white`}>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-white/75">{lesson.category} • {lesson.duration}</p>
          <h1 className="mt-3 text-4xl font-black tracking-tight">{lesson.title}</h1>
          <p className="mt-4 max-w-3xl text-white/85">{lesson.summary}</p>
        </div>
        <div className="p-8">
          <h2 className="text-2xl font-black">Lesson Content</h2>
          <div className="prose-ui mt-5 whitespace-pre-line text-slate-700">{lesson.content}</div>
          {message && <div className="mt-6 rounded-2xl bg-emerald-50 p-4 font-semibold text-emerald-700">{message}</div>}
          <div className="mt-8 flex flex-wrap gap-3">
            <button onClick={completeLesson} className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 font-bold text-white"><CheckCircle2 size={18} /> Mark as Completed</button>
            {quiz && <Link to={`/quiz/${lesson._id}`} className="inline-flex items-center gap-2 rounded-2xl bg-violet-600 px-5 py-3 font-bold text-white"><ClipboardCheck size={18} /> Attempt Quiz</Link>}
          </div>
        </div>
      </article>

      <aside className="space-y-5">
        <div className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl">
          <p className="text-sm font-bold text-violet-700">Learning Outcomes</p>
          <div className="mt-4 space-y-3">
            {lesson.outcomes?.map((item) => (
              <div key={item} className="flex gap-3 rounded-2xl bg-slate-50 p-3 text-sm font-semibold text-slate-700"><CheckCircle2 className="text-emerald-600" size={18} />{item}</div>
            ))}
          </div>
        </div>
        <Link to="/assistant" className="block rounded-3xl bg-slate-950 p-6 text-white shadow-soft">
          <Sparkles />
          <h3 className="mt-4 text-xl font-black">Confused?</h3>
          <p className="mt-2 text-sm leading-6 text-slate-300">Ask the AI learning assistant to explain this topic in simpler words.</p>
        </Link>
      </aside>
    </div>
  );
}
