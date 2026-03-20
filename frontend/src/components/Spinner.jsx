// Show a reusable loading spinner while data or auth state is being prepared.
const Spinner = ({ label = 'Loading...' }) => {
  return (
    <div className="flex min-h-[200px] items-center justify-center">
      <div className="flex flex-col items-center gap-3">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-brand-600" />
        <p className="text-sm font-medium text-slate-500">{label}</p>
      </div>
    </div>
  );
};

export default Spinner;
