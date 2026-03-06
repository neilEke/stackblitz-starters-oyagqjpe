import { cookies } from 'next/headers';
import { createServerSupabase } from '@/lib/supabaseServer';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  // 1. You MUST await cookies()
  const cookieStore = await cookies();

  // 2. Pass that store into your helper
  const supabase = createServerSupabase(cookieStore);

  const { data: orders } = await supabase.from('orders').select('*');

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Dashboard: Database Test</h1>
      <pre className="bg-slate-100 p-4 rounded">
        {JSON.stringify(orders, null, 2)}
      </pre>
    </div>
  );
}
