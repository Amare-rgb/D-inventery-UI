export const dynamic = 'force-dynamic';

// Global array to hold client stream controllers
const clients = new Set<ReadableStreamDefaultController>();

export function GET(req: Request) {
  const stream = new ReadableStream({
    start(controller) {
      clients.add(controller);
      
      req.signal.addEventListener('abort', () => {
        clients.delete(controller);
      });
    }
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache, no-transform',
      'Connection': 'keep-alive',
    },
  });
}

// Function to notify all connected clients
export function triggerSSEEvent(event: string, data: any) {
  const payload = `event: ${event}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const client of clients) {
    try {
      client.enqueue(new TextEncoder().encode(payload));
    } catch (e) {
      clients.delete(client);
    }
  }
}
