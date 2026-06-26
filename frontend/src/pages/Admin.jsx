import { useEffect, useState } from 'react';
import { BookOpen, ClipboardCheck, Layers3, Users } from 'lucide-react';
import api from '../api/axios.js';
import StatCard from '../components/StatCard.jsx';

export default function Admin() {
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    Promise.all([api.get('/admin/stats'), api.get('/admin/users'), api.get('/admin/submissions')]).then(([s, u, sub]) => {
      setStats(s.data);
      setUsers(u.data);
      setSubmissions(sub.data);
    });
  }, []);

  return (
    <div>
      <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft">
        <p className="text-sm font-bold text-violet-200">Admin Dashboard</p>
        <h1 className="mt-2 text-4xl font-black">Manage AI UI/UX Education System</h1>
        <p className="mt-2 max-w-2xl text-slate-300">Monitor learners, lessons, quizzes, design tasks, feedback records, and learner progress.</p>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Learners" value={stats?.users || 0} icon={Users} />
        <StatCard title="Lessons" value={stats?.lessons || 0} icon={BookOpen} />
        <StatCard title="Quizzes" value={stats?.quizzes || 0} icon={Layers3} />
        <StatCard title="Submissions" value={stats?.submissions || 0} icon={ClipboardCheck} />
      </div>

      <div className="mt-6 grid gap-5 xl:grid-cols-2">
        <section className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl">
          <h2 className="text-2xl font-black">Registered Users</h2>
          <div className="mt-5 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase text-slate-500">
                <tr><th className="py-3">Name</th><th>Email</th><th>Role</th></tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {users.map((u) => (
                  <tr key={u._id}><td className="py-3 font-bold">{u.name}</td><td>{u.email}</td><td className="capitalize">{u.role}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl">
          <h2 className="text-2xl font-black">Design Task Submissions</h2>
          <div className="mt-5 max-h-[420px] space-y-3 overflow-y-auto pr-2">
            {submissions.flatMap((task) => task.submissions.map((sub) => ({ task, sub }))).map(({ task, sub }) => (
              <div key={sub._id} className="rounded-2xl bg-slate-100 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-black">{task.title}</p>
                    <p className="text-sm text-slate-500">{sub.user?.name} • {sub.status}</p>
                  </div>
                  {sub.score !== null && <span className="rounded-full bg-white px-3 py-1 text-sm font-black text-violet-700">{sub.score}%</span>}
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">{sub.description}</p>
              </div>
            ))}
            {!submissions.flatMap((task) => task.submissions).length && <p className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-500">No submissions yet.</p>}
          </div>
        </section>
      </div>

      <section className="mt-6 rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl">
        <h2 className="text-2xl font-black">API Management Notes</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">The backend includes admin routes for creating, updating, and deleting lessons, creating quizzes, creating design tasks, viewing users, viewing progress, and reviewing submissions. You can connect these endpoints to additional admin forms when expanding the project.</p>
      </section>
    </div>
  );
}
