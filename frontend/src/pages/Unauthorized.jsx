import { ShieldX } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Render a friendly unauthorized access page for blocked routes.
const Unauthorized = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-xl rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center text-white shadow-card backdrop-blur">
        <div className="mx-auto inline-flex rounded-3xl bg-rose-500/20 p-4 text-rose-300">
          <ShieldX size={36} />
        </div>
        <h1 className="mt-6 text-3xl font-semibold">403 - You are not authorized to view this page</h1>
        <p className="mt-3 text-sm leading-7 text-slate-300">
          Your current role does not have permission to access this area.
        </p>
        <button
          type="button"
          onClick={() => navigate('/dashboard')}
          className="mt-8 rounded-2xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
        >
          Go to Dashboard
        </button>
      </div>
    </div>
  );
};

export default Unauthorized;
