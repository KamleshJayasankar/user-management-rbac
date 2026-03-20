import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../hooks/useAuth';
import { changePassword, updateProfile } from '../api/userAPI';

// Validate the profile update form.
const profileSchema = yup.object({
  name: yup.string().trim().required('Name is required'),
});

// Validate the password change form.
const passwordSchema = yup.object({
  oldPassword: yup.string().required('Old password is required'),
  newPassword: yup
    .string()
    .min(8, 'New password must be at least 8 characters')
    .required('New password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('newPassword')], 'Passwords must match')
    .required('Please confirm your new password'),
});

// Render the profile page for editing the logged-in user's information.
const Profile = () => {
  const { user, updateUser } = useAuth();

  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    reset: resetProfileForm,
    formState: { errors: profileErrors, isSubmitting: isUpdatingProfile },
  } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: user?.name || '',
    },
  });

  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    reset: resetPasswordForm,
    formState: { errors: passwordErrors, isSubmitting: isUpdatingPassword },
  } = useForm({
    resolver: yupResolver(passwordSchema),
  });

  // Keep the form in sync if the user profile changes after load.
  useEffect(() => {
    resetProfileForm({
      name: user?.name || '',
    });
  }, [resetProfileForm, user]);

  const onUpdateProfile = async (values) => {
    try {
      const data = await updateProfile({ name: values.name });
      updateUser(data.user);
      toast.success('Profile updated successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update profile');
    }
  };

  const onChangePassword = async (values) => {
    try {
      await changePassword({
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      });

      resetPasswordForm();
      toast.success('Password changed successfully');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to change password');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <Navbar />

      <div className="lg:flex">
        <Sidebar />

        <main className="flex-1 space-y-6 p-4 sm:p-6">
          <section className="rounded-[2rem] bg-white p-6 shadow-card">
            <h1 className="text-2xl font-semibold text-slate-900">Profile</h1>
            <p className="mt-2 text-sm text-slate-500">
              Manage your personal information and account security.
            </p>

            <div className="mt-6 grid gap-4 rounded-3xl bg-slate-50 p-5 sm:grid-cols-2">
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Email</p>
                <p className="mt-2 font-medium text-slate-900">{user?.email}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wide text-slate-400">Current Role</p>
                <p className="mt-2 font-medium capitalize text-slate-900">{user?.role}</p>
              </div>
            </div>
          </section>

          <section className="grid gap-6 xl:grid-cols-2">
            <div className="rounded-[2rem] bg-white p-6 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Update Name</h2>
              <form onSubmit={handleProfileSubmit(onUpdateProfile)} className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">Name</label>
                  <input
                    type="text"
                    {...registerProfile('name')}
                    className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-500"
                  />
                  {profileErrors.name && (
                    <p className="mt-2 text-sm text-rose-600">{profileErrors.name.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isUpdatingProfile}
                  className="rounded-2xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isUpdatingProfile ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-card">
              <h2 className="text-xl font-semibold text-slate-900">Change Password</h2>
              <form onSubmit={handlePasswordSubmit(onChangePassword)} className="mt-6 space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Old Password
                  </label>
                  <input
                    type="password"
                    {...registerPassword('oldPassword')}
                    className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-500"
                  />
                  {passwordErrors.oldPassword && (
                    <p className="mt-2 text-sm text-rose-600">
                      {passwordErrors.oldPassword.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    New Password
                  </label>
                  <input
                    type="password"
                    {...registerPassword('newPassword')}
                    className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-500"
                  />
                  {passwordErrors.newPassword && (
                    <p className="mt-2 text-sm text-rose-600">
                      {passwordErrors.newPassword.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-slate-700">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    {...registerPassword('confirmPassword')}
                    className="w-full rounded-2xl border border-slate-300 px-4 py-3 outline-none transition focus:border-brand-500"
                  />
                  {passwordErrors.confirmPassword && (
                    <p className="mt-2 text-sm text-rose-600">
                      {passwordErrors.confirmPassword.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isUpdatingPassword}
                  className="rounded-2xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isUpdatingPassword ? 'Updating...' : 'Change Password'}
                </button>
              </form>
            </div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Profile;
