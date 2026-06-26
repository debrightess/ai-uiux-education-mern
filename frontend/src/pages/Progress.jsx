import { useEffect, useState } from 'react';
import { BookCheck, Flame, Trophy } from 'lucide-react';
import api from '../api/axios.js';
import StatCard from '../components/StatCard.jsx';
import ProgressRing from '../components/ProgressRing.jsx';
import EmptyState from '../components/EmptyState.jsx';

export default function Progress() {
  const [progress, setProgress] = useState(null);

  useEffect(() => {
    api.get('/progress/me').then((res) => setProgress(res.data));
  }, []);

  return (
    <div>
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.2em] text-violet-700">Progress Tracking</p>
        <h1 className="mt-2 text-4xl font-black tracking-tight text-slate-950">Your UI/UX Learning Growth</h1>
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <ProgressRing value={progress?.lessonCompletion || 0} />
        <div className="grid gap-5 sm:grid-cols-3">
          <StatCard title="Points" value={progress?.totalPoints || 0} icon={Trophy} />
          <StatCard title="Completed" value={progress?.completedCount || 0} icon={BookCheck} />
          <StatCard title="Streak" value={progress?.streak || 0} icon={Flame} />
        </div>
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        <section className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl">
          <h2 className="text-2xl font-black">Completed Lessons</h2>
          <div className="mt-5 space-y-3">
            {progress?.completedLessons?.map((lesson) => (
              <div key={lesson._id} className="rounded-2xl bg-slate-100 p-4">
                <p className="font-bold">{lesson.title}</p>
                <p className="text-sm text-slate-500">{lesson.category}</p>
              </div>
            ))}
            {!progress?.completedLessons?.length && <EmptyState title="No completed lessons" text="Open a lesson and mark it as completed to build your progress." />}
          </div>
        </section>

        <section className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl">
          <h2 className="text-2xl font-black">Latest Quiz Scores</h2>
          <div className="mt-5 space-y-3">
            {progress?.latestScores?.map((score) => (
              <div key={score._id} className="flex items-center justify-between rounded-2xl bg-slate-100 p-4">
                <div>
                  <p className="font-bold">{score.quiz?.title || 'Quiz'}</p>
                  <p className="text-sm text-slate-500">{score.lesson?.title}</p>
                </div>
                <span className="rounded-full bg-white px-3 py-1 text-sm font-black text-violet-700">{score.percentage}%</span>
              </div>
            ))}
            {!progress?.latestScores?.length && <EmptyState title="No quiz scores" text="Attempt a quiz after completing a lesson to see scores here." />}
          </div>
        </section>
      </div>
    </div>
  );
}
