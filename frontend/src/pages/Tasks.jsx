import { useEffect, useState } from 'react';
import { ClipboardCheck } from 'lucide-react';
import api from '../api/axios.js';
import EmptyState from '../components/EmptyState.jsx';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);
  const [selected, setSelected] = useState(null);
  const [form, setForm] = useState({ description: '', fileUrl: '' });
  const [message, setMessage] = useState('');

  const load = () => api.get('/tasks').then((res) => setTasks(res.data));
  useEffect(() => { load(); }, []);

  const submit = async (e) => {
    e.preventDefault();
    await api.post(`/tasks/${selected._id}/submit`, form);
    setMessage('Design task submitted successfully.');
    setForm({ description: '', fileUrl: '' });
    setSelected(null);
    load();
  };

  return (
    <div>
      <div className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft">
        <p className="text-sm font-bold text-violet-200">Practice</p>
        <h1 className="mt-2 text-4xl font-black">UI/UX Design Tasks</h1>
        <p className="mt-2 max-w-2xl text-slate-300">Apply what you learn by submitting design explanations, links, or written task responses.</p>
      </div>

      {message && <div className="mt-5 rounded-2xl bg-emerald-50 p-4 font-semibold text-emerald-700">{message}</div>}

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        {tasks.map((task) => (
          <div key={task._id} className="rounded-3xl border border-white/70 bg-white/85 p-6 shadow-soft backdrop-blur-xl">
            <div className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-700"><ClipboardCheck /></div>
            <p className="mt-5 text-xs font-bold uppercase tracking-[0.2em] text-violet-700">{task.difficulty}</p>
            <h2 className="mt-2 text-xl font-black">{task.title}</h2>
            <p className="mt-3 line-clamp-4 text-sm leading-6 text-slate-600">{task.brief}</p>
            <button onClick={() => setSelected(task)} className="mt-5 rounded-2xl bg-violet-600 px-5 py-3 font-bold text-white">Submit Task</button>
          </div>
        ))}
      </div>

      {!tasks.length && <div className="mt-6"><EmptyState title="No tasks yet" text="Admin can add design practice tasks from the backend API." /></div>}

      {selected && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/60 p-4 backdrop-blur-sm">
          <form onSubmit={submit} className="w-full max-w-xl rounded-[2rem] bg-white p-6 shadow-2xl">
            <h2 className="text-2xl font-black">Submit: {selected.title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{selected.brief}</p>
            <label className="mt-5 block text-sm font-bold text-slate-700">Your design explanation</label>
            <textarea className="input min-h-32" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} required />
            <label className="mt-4 block text-sm font-bold text-slate-700">Design link or file URL</label>
            <input className="input" value={form.fileUrl} onChange={(e) => setForm({ ...form, fileUrl: e.target.value })} placeholder="Optional Figma, Google Drive, or image URL" />
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setSelected(null)} className="rounded-2xl bg-slate-100 px-5 py-3 font-bold text-slate-700">Cancel</button>
              <button className="rounded-2xl bg-violet-600 px-5 py-3 font-bold text-white">Submit</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
