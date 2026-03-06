export default function LandingPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-slate-50">
      <h1 className="text-4xl font-bold text-slate-900">Logistics App</h1>
      <p className="text-slate-600 mt-2">Foundation is stable.</p>
      <a
        href="/login"
        className="mt-4 px-4 py-2 bg-blue-600 text-white rounded"
      >
        Go to Login
      </a>
    </div>
  );
}
