import { getOverviewData } from '@/lib/system/overview';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getOverviewData();
  return Response.json(data);
}
