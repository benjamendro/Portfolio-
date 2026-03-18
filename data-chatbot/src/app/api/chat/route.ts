import { handleChat } from '@/lib/agents/router';
import type { ModelMessage } from 'ai';

export async function POST(req: Request) {
  try {
    const { messages } = (await req.json()) as { messages: ModelMessage[] };

    if (!messages || !Array.isArray(messages)) {
      return new Response(JSON.stringify({ error: 'Messages are required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    const result = await handleChat(messages);
    return result.toUIMessageStreamResponse();
  } catch (error) {
    console.error('[chat] Error:', error);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
}
