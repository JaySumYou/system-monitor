import { getMemoryData } from '@/lib/system/memory';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getMemoryData();
  return Response.json(data);
}
