import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import api from '../api/axios.js';
import LessonCard from '../components/LessonCard.jsx';

export default function Lessons() {
  const [lessons, setLessons] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    api.get('/lessons').then((res) => setLessons(res.data));
  }, []);

  const filtered = lessons.filter((lesson) => `${lesson.title} ${lesson.category} ${lesson.summary}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700">Lessons</p>
          <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950">Beginner UI/UX Curriculum</h1>
          <p className="mt-2 max-w-2xl text-slate-600">Learn from foundations to practical interface design principles.</p>
        </div>
        <div className="relative w-full lg:max-w-sm">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search lessons..." className="input pl-11" />
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((lesson) => <LessonCard key={lesson._id} lesson={lesson} />)}
      </div>
    </div>
  );
}
