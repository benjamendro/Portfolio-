import { cbsClient } from '@/lib/api/cbs-client';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const path = searchParams.get('path') || undefined;

  try {
    const result = await cbsClient.browseCatalog(path);
    return Response.json(result);
  } catch (error) {
    console.error('[cbs] Error:', error);
    return Response.json({ error: 'Failed to browse CBS catalog' }, { status: 500 });
  }
}
