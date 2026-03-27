import { getDiskData } from '@/lib/system/disk';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getDiskData();
  return Response.json(data);
}
