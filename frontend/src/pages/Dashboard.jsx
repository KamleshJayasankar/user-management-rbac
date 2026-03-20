import { useEffect, useState } from 'react';
import { Activity, BadgeCheck, Users } from 'lucide-react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Spinner from '../components/Spinner';
import { useAuth } from '../hooks/useAuth';
import { getUsers } from '../api/userAPI';

// Render the dashboard and fetch admin-only user stats when needed.
const Dashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState({
    totalUsers: user?.role === 'admin' ? 0 : 1,
    activeUsers: user?.role === 'admin' ? 0 : user?.isActive ? 1 : 0,
    role: user?.role || 'user',
  });
  const [loading, setLoading] = useState(user?.role === 'admin');

  useEffect(() => {
    const loadStats = async () => {
      if (user?.role !== 'admin') {
        setLoading(false);
        return;
      }

      try {
        const data = await getUsers(1, 100000);
        const totalUsers = data.pagination.totalUsers;
        const activeUsers = data.users.filter((member) => member.isActive).length;

        setStats({
          totalUsers,
          activeUsers,
          role: user.role,
        });
      } catch (error) {
        setStats((currentStats) => ({
          ...currentStats,
          role: user?.role || 'admin',
        }));
      } finally {
        setLoading(false);
      }
    };

    loadStats();
  }, [user]);

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      accent: 'bg-brand-100 text-brand-700',
    },
    {
      title: 'Active Users',
      value: stats.activeUsers,
      icon: Activity,
      accent: 'bg-emerald-100 text-emerald-700',
    },
    {
      title: 'Your Role',
      value: stats.role,
      icon: BadgeCheck,
      accent: 'bg-amber-100 text-amber-700',
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="lg:flex">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6">
          <section className="rounded-[2rem] bg-gradient-to-r from-slate-900 via-slate-800 to-brand-700 p-8 text-white shadow-card">
            <p className="text-sm uppercase tracking-[0.25em] text-brand-100">Overview</p>
            <h2 className="mt-3 text-3xl font-semibold">Welcome back, {user?.name}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200">
              Your current access level is{' '}
              <span className="rounded-full bg-white/10 px-3 py-1 font-semibold uppercase tracking-wide">
                {user?.role}
              </span>
              . Use the dashboard to monitor the system and manage your account.
            </p>
          </section>

          {loading ? (
            <Spinner label="Loading dashboard stats..." />
          ) : (
            <section className="mt-6 grid gap-5 md:grid-cols-3">
              {statCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div key={card.title} className="rounded-[2rem] bg-white p-6 shadow-card">
                    <div className={`inline-flex rounded-2xl p-3 ${card.accent}`}>
                      <Icon size={22} />
                    </div>
                    <p className="mt-5 text-sm text-slate-500">{card.title}</p>
                    <h3 className="mt-2 text-3xl font-semibold capitalize text-slate-900">
                      {card.value}
                    </h3>
                  </div>
                );
              })}
            </section>
          )}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
