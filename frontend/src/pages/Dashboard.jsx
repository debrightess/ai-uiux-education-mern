import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Bot, ClipboardCheck, Flame, Sparkles, Trophy } from 'lucide-react';
import api from '../api/axios.js';
import { useAuth } from '../context/AuthContext.jsx';
import StatCard from '../components/StatCard.jsx';
import ProgressRing from '../components/ProgressRing.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const [progress, setProgress] = useState(null);
  const [recommendation, setRecommendation] = useState(null);

  useEffect(() => {
    Promise.all([api.get('/progress/me'), api.get('/ai/recommendations')]).then(([p, r]) => {
      setProgress(p.data);
      setRecommendation(r.data);
    });
  }, []);

  return (
    <div>
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold text-violet-200"><Sparkles size={17} /> Beginner UI/UX Learning Dashboard</p>
            <h1 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">Hello, {user?.name}</h1>
            <p className="mt-3 max-w-2xl text-slate-300">Continue your lessons, test your knowledge, and use AI support whenever a design concept feels confusing.</p>
          </div>
          <Link to="/lessons" className="rounded-2xl bg-white px-6 py-4 text-center font-bold text-slate-950">Continue Learning</Link>
        </div>
      </motion.div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Completed Lessons" value={`${progress?.completedCount || 0}/${progress?.lessonsTotal || 0}`} subtitle="Lessons finished" icon={BookOpen} />
        <StatCard title="Average Quiz" value={`${progress?.averageQuiz || 0}%`} subtitle="Across submitted quizzes" icon={Trophy} />
        <StatCard title="Learning Points" value={progress?.totalPoints || 0} subtitle="Earned from lessons and quizzes" icon={Flame} />
        <StatCard title="Current Streak" value={progress?.streak || 0} subtitle="Learning actions completed" icon={Sparkles} />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <ProgressRing value={progress?.lessonCompletion || 0} />
        <div className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl">
          <p className="text-sm font-bold text-violet-700">AI Recommendation</p>
          <h2 className="mt-2 text-2xl font-black">{recommendation?.recommendation?.title || 'Start your first lesson'}</h2>
          <p className="mt-3 leading-7 text-slate-600">{recommendation?.reason || 'The system will recommend lessons based on your progress and quiz results.'}</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link to={recommendation?.recommendation ? `/lessons/${recommendation.recommendation.slug}` : '/lessons'} className="rounded-2xl bg-violet-600 px-5 py-3 font-bold text-white">Open Recommended Lesson</Link>
            <Link to="/assistant" className="inline-flex items-center gap-2 rounded-2xl bg-slate-100 px-5 py-3 font-bold text-slate-700"><Bot size={18} /> Ask AI Assistant</Link>
          </div>
        </div>
      </div>

      <div className="mt-6 grid gap-5 md:grid-cols-3">
        {[
          { title: 'Access Lessons', text: 'Study beginner UI/UX topics in a structured order.', to: '/lessons', icon: BookOpen },
          { title: 'Submit Design Task', text: 'Practice by redesigning screens and explaining design choices.', to: '/tasks', icon: ClipboardCheck },
          { title: 'Track Progress', text: 'View completed lessons, quiz scores and learning points.', to: '/progress', icon: Trophy },
        ].map(({ title, text, to, icon: Icon }) => (
          <Link key={title} to={to} className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl transition hover:-translate-y-1">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700"><Icon /></div>
            <h3 className="mt-5 text-xl font-black">{title}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
