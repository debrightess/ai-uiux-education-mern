import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'learner@uiuxai.com', password: 'Learner12345' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const user = await login(form.email, form.password);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="grid min-h-screen bg-mesh px-4 py-8 lg:grid-cols-2">
      <div className="hidden items-center justify-center p-8 lg:flex">
        <div className="max-w-xl">
          <div className="grid h-16 w-16 place-items-center rounded-3xl bg-slate-950 text-white"><GraduationCap size={32} /></div>
          <h1 className="mt-8 text-6xl font-black leading-tight tracking-tight text-slate-950">Welcome back to your UI/UX learning space.</h1>
          <p className="mt-5 text-lg leading-8 text-slate-600">Continue lessons, ask the AI assistant questions, complete quizzes, and track your design growth.</p>
        </div>
      </div>
      <div className="flex items-center justify-center">
        <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-soft backdrop-blur-xl">
          <h2 className="text-3xl font-black text-slate-950">Login</h2>
          <p className="mt-2 text-sm text-slate-500">Use the seeded learner or admin account.</p>
          {error && <div className="mt-5 rounded-2xl bg-rose-50 p-3 text-sm font-semibold text-rose-600">{error}</div>}
          <label className="mt-6 block text-sm font-bold text-slate-700">Email</label>
          <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
          <label className="mt-4 block text-sm font-bold text-slate-700">Password</label>
          <input className="input" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
          <button disabled={loading} className="mt-6 w-full rounded-2xl bg-violet-600 px-5 py-4 font-bold text-white shadow-lg shadow-violet-200 hover:bg-violet-700 disabled:opacity-60">
            {loading ? 'Signing in...' : 'Login'}
          </button>
          <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
            <button type="button" onClick={() => setForm({ email: 'learner@uiuxai.com', password: 'Learner12345' })} className="rounded-xl bg-slate-100 px-3 py-2 font-bold text-slate-600">Learner demo</button>
            <button type="button" onClick={() => setForm({ email: 'admin@uiuxai.com', password: 'Admin12345' })} className="rounded-xl bg-slate-950 px-3 py-2 font-bold text-white">Admin demo</button>
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">No account? <Link to="/register" className="font-bold text-violet-700">Create one</Link></p>
        </form>
      </div>
    </div>
  );
}
