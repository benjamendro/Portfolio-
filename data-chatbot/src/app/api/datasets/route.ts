import { datagovClient } from '@/lib/api/datagov-client';

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const query = searchParams.get('q') || '';
  const limit = parseInt(searchParams.get('limit') || '20', 10);

  try {
    const result = await datagovClient.searchDatasets(query, limit);
    return Response.json(result);
  } catch (error) {
    console.error('[datasets] Error:', error);
    return Response.json({ error: 'Failed to search datasets' }, { status: 500 });
  }
}
