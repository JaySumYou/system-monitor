import { getProcessesData } from '@/lib/system/processes';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getProcessesData();
  return Response.json(data);
}
