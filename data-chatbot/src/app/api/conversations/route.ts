import {
  listConversations,
  createConversation,
  getConversation,
  deleteConversation,
} from '@/lib/db/conversations';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  try {
    if (id) {
      const conversation = getConversation(id);
      if (!conversation) {
        return Response.json({ error: 'Conversation not found' }, { status: 404 });
      }
      return Response.json(conversation);
    }

    const conversations = listConversations();
    return Response.json(conversations);
  } catch (error) {
    console.error('[conversations] Error:', error);
    return Response.json({ error: 'Failed to fetch conversations' }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { title } = await req.json();
    const conversation = createConversation(title || 'שיחה חדשה');
    return Response.json(conversation, { status: 201 });
  } catch (error) {
    console.error('[conversations] Error:', error);
    return Response.json({ error: 'Failed to create conversation' }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  const { searchParams } = new URL(req.url);
  const id = searchParams.get('id');

  if (!id) {
    return Response.json({ error: 'Conversation ID required' }, { status: 400 });
  }

  try {
    deleteConversation(id);
    return Response.json({ ok: true });
  } catch (error) {
    console.error('[conversations] Error:', error);
    return Response.json({ error: 'Failed to delete conversation' }, { status: 500 });
  }
}
