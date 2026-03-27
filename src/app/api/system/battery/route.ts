import { getBatteryData } from '@/lib/system/battery';

export const dynamic = 'force-dynamic';

export async function GET() {
  const data = await getBatteryData();
  return Response.json(data);
}
