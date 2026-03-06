// Notice we REMOVED the Supabase logic from here.
// The Middleware already verified the user exists!

export default function SecureLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="p-4 bg-white border-b shadow-sm">
        <span className="font-bold text-blue-600">Secure Dashboard</span>
      </nav>
      <main>{children}</main>
    </div>
  );
}
