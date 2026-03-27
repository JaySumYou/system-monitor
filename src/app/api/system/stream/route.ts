import { getOverviewData } from '@/lib/system/overview';

export const dynamic = 'force-dynamic';

export async function GET() {
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      const send = async () => {
        try {
          const data = await getOverviewData();
          controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
        } catch {
          // skip failed reads
        }
      };

      await send();
      const interval = setInterval(send, 1500);

      // Cleanup when client disconnects
      const cleanup = () => clearInterval(interval);
      (controller as unknown as { signal?: AbortSignal }).signal?.addEventListener('abort', cleanup);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
