import { getCpuData } from '@/lib/system/cpu';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getCpuData();
  return Response.json(data);
}
