import { getNetworkData } from '@/lib/system/network';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getNetworkData();
  return Response.json(data);
}
