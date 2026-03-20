import { LayoutDashboard, Settings2, ShieldAlert, Users } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

// Render the app sidebar and show admin links only when appropriate.
const Sidebar = () => {
  const { user } = useAuth();

  const navClassName = ({ isActive }) =>
    `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
      isActive
        ? 'bg-brand-600 text-white shadow-card'
        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <aside className="w-full border-r border-slate-200 bg-white lg:min-h-[calc(100vh-4rem)] lg:w-72">
      <div className="space-y-8 p-4 sm:p-6">
        <div className="rounded-3xl bg-slate-900 p-5 text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Signed in as</p>
          <h2 className="mt-2 text-xl font-semibold">{user?.name}</h2>
          <p className="mt-1 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide">
            {user?.role}
          </p>
        </div>

        <nav className="space-y-2">
          <NavLink to="/dashboard" className={navClassName}>
            <LayoutDashboard size={18} />
            Dashboard
          </NavLink>

          <NavLink to="/profile" className={navClassName}>
            <Settings2 size={18} />
            Profile
          </NavLink>

          {user?.role === 'admin' && (
            <NavLink to="/admin/users" className={navClassName}>
              <Users size={18} />
              Manage Users
            </NavLink>
          )}

          {user?.role !== 'admin' && (
            <div className="flex items-center gap-3 rounded-2xl border border-dashed border-slate-200 px-4 py-3 text-sm text-slate-500">
              <ShieldAlert size={18} />
              Admin tools are hidden for your role.
            </div>
          )}
        </nav>
      </div>
    </aside>
  );
};

export default Sidebar;
