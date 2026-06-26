import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register, loading } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(form);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-mesh px-4 py-8">
      <form onSubmit={submit} className="w-full max-w-md rounded-[2rem] border border-white/70 bg-white/85 p-8 shadow-soft backdrop-blur-xl">
        <div className="rounded-3xl bg-slate-950 p-5 text-white">
          <p className="text-sm font-bold text-violet-200">Start your design journey</p>
          <h1 className="mt-2 text-3xl font-black">Create Learner Account</h1>
        </div>
        {error && <div className="mt-5 rounded-2xl bg-rose-50 p-3 text-sm font-semibold text-rose-600">{error}</div>}
        <label className="mt-6 block text-sm font-bold text-slate-700">Full name</label>
        <input className="input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <label className="mt-4 block text-sm font-bold text-slate-700">Email</label>
        <input className="input" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        <label className="mt-4 block text-sm font-bold text-slate-700">Password</label>
        <input className="input" type="password" minLength="6" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        <button disabled={loading} className="mt-6 w-full rounded-2xl bg-violet-600 px-5 py-4 font-bold text-white shadow-lg shadow-violet-200 hover:bg-violet-700 disabled:opacity-60">
          {loading ? 'Creating...' : 'Create Account'}
        </button>
        <p className="mt-6 text-center text-sm text-slate-500">Already have an account? <Link to="/login" className="font-bold text-violet-700">Login</Link></p>
      </form>
    </div>
  );
}
