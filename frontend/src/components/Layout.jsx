import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BookOpen, Bot, ClipboardCheck, GraduationCap, LayoutDashboard, LogOut, Shield, Trophy } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/lessons', label: 'Lessons', icon: BookOpen },
  { to: '/assistant', label: 'AI Assistant', icon: Bot },
  { to: '/tasks', label: 'Design Tasks', icon: ClipboardCheck },
  { to: '/progress', label: 'Progress', icon: Trophy },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-mesh text-slate-900">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-white/70 bg-white/75 p-5 shadow-soft backdrop-blur-xl lg:block">
        <div className="mb-8 flex items-center gap-3 rounded-3xl bg-slate-950 p-4 text-white">
          <div className="grid h-12 w-12 place-items-center rounded-2xl bg-white/15">
            <GraduationCap />
          </div>
          <div>
            <p className="text-sm text-slate-300">AI Education</p>
            <h1 className="font-bold leading-tight">UI/UX Academy</h1>
          </div>
        </div>

        <nav className="space-y-2">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive ? 'bg-violet-600 text-white shadow-lg shadow-violet-200' : 'text-slate-600 hover:bg-white hover:text-violet-700'
                }`
              }
            >
              <Icon size={19} /> {label}
            </NavLink>
          ))}
          {user?.role === 'admin' && (
            <NavLink
              to="/admin"
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                  isActive ? 'bg-slate-950 text-white shadow-lg shadow-slate-300' : 'text-slate-600 hover:bg-white hover:text-slate-950'
                }`
              }
            >
              <Shield size={19} /> Admin Panel
            </NavLink>
          )}
        </nav>

        <div className="absolute bottom-5 left-5 right-5 rounded-3xl border border-slate-200 bg-white p-4">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-2xl text-sm font-bold text-white" style={{ backgroundColor: user?.avatarColor || '#7c3aed' }}>
              {user?.name?.slice(0, 1)}
            </div>
            <div className="min-w-0">
              <p className="truncate font-bold">{user?.name}</p>
              <p className="text-xs capitalize text-slate-500">{user?.role}</p>
            </div>
          </div>
          <button onClick={handleLogout} className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-rose-50 hover:text-rose-600">
            <LogOut size={17} /> Logout
          </button>
        </div>
      </aside>

      <main className="lg:pl-72">
        <header className="sticky top-0 z-20 border-b border-white/70 bg-white/75 px-4 py-3 backdrop-blur-xl lg:hidden">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-bold"><GraduationCap /> UI/UX Academy</div>
            <button onClick={handleLogout} className="rounded-xl bg-slate-950 px-3 py-2 text-sm font-semibold text-white">Logout</button>
          </div>
          <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
            {links.map(({ to, label }) => (
              <NavLink key={to} to={to} className="shrink-0 rounded-full bg-white px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm">{label}</NavLink>
            ))}
            {user?.role === 'admin' && <NavLink to="/admin" className="shrink-0 rounded-full bg-slate-950 px-3 py-2 text-xs font-semibold text-white">Admin</NavLink>}
          </div>
        </header>
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
