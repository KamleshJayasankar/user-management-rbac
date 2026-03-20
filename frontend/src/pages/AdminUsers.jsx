import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import Spinner from '../components/Spinner';
import UserTable from '../components/UserTable';
import { useAuth } from '../hooks/useAuth';
import {
  deleteUserById,
  getUsers,
  toggleUserStatus,
  updateUserRole,
} from '../api/userAPI';

// Render the admin user management page with pagination and actions.
const AdminUsers = () => {
  const { user } = useAuth();
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    totalPages: 1,
    totalUsers: 0,
  });
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState('');

  const fetchUsers = async (page = pagination.page) => {
    setLoading(true);

    try {
      const data = await getUsers(page, pagination.limit);
      setUsers(data.users);
      setPagination(data.pagination);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers(1);
  }, []);

  const handleRoleChange = async (id, role) => {
    setActionLoading(id);

    try {
      await updateUserRole(id, role);
      toast.success('User role updated');
      await fetchUsers(pagination.page);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update role');
    } finally {
      setActionLoading('');
    }
  };

  const handleToggleStatus = async (id) => {
    setActionLoading(id);

    try {
      await toggleUserStatus(id);
      toast.success('User status updated');
      await fetchUsers(pagination.page);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update status');
    } finally {
      setActionLoading('');
    }
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm('Are you sure you want to delete this user?');

    if (!confirmed) {
      return;
    }

    setActionLoading(id);

    try {
      await deleteUserById(id);
      toast.success('User deleted successfully');

      const nextPage =
        users.length === 1 && pagination.page > 1 ? pagination.page - 1 : pagination.page;
      await fetchUsers(nextPage);
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete user');
    } finally {
      setActionLoading('');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="lg:flex">
        <Sidebar />

        <main className="flex-1 p-4 sm:p-6">
          <section className="rounded-[2rem] bg-white p-6 shadow-card">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h1 className="text-2xl font-semibold text-slate-900">Admin Users</h1>
                <p className="mt-2 text-sm text-slate-500">
                  Manage user roles, active status, and account removal.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
                Total users: <span className="font-semibold text-slate-900">{pagination.totalUsers}</span>
              </div>
            </div>
          </section>

          <div className="mt-6">
            {loading ? (
              <Spinner label="Loading users..." />
            ) : (
              <>
                <UserTable
                  users={users}
                  currentUserId={user?._id}
                  onRoleChange={handleRoleChange}
                  onToggleStatus={handleToggleStatus}
                  onDelete={handleDelete}
                  actionLoading={actionLoading}
                />

                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-sm text-slate-500">
                    Page {pagination.page} of {pagination.totalPages}
                  </p>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      disabled={pagination.page <= 1}
                      onClick={() => fetchUsers(pagination.page - 1)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Previous
                    </button>

                    <button
                      type="button"
                      disabled={pagination.page >= pagination.totalPages}
                      onClick={() => fetchUsers(pagination.page + 1)}
                      className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  );
};

export default AdminUsers;
