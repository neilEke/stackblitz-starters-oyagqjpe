// Use relative paths to bypass tsconfig/alias issues entirely
import { createServerSupabase } from '../../lib/supabaseServer';
import { cookies } from 'next/headers';

export const dynamic = 'force-dynamic';

export default async function TestDB() {
  const cookieStore = await cookies();
  const supabase = createServerSupabase(cookieStore);

  const { data, error } = await supabase.from('orders').select('*').limit(1);

  return (
    <div className="p-10 font-sans">
      <h1 className="text-2xl font-bold">Database Test</h1>
      {error ? (
        <div className="bg-red-50 p-4 border border-red-200 text-red-700 mt-4">
          Error: {error.message}
        </div>
      ) : (
        <div className="bg-green-50 p-4 border border-green-200 text-green-700 mt-4">
          Success! Connection established.
        </div>
      )}
      <pre className="mt-4 bg-slate-100 p-4 rounded text-xs overflow-auto">
        {JSON.stringify(data || [], null, 2)}
      </pre>
    </div>
  );
}
