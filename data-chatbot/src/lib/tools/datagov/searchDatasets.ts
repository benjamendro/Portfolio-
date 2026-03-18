import { z } from 'zod';
import { tool } from 'ai';
import { datagovClient } from '@/lib/api/datagov-client';

export const searchDatasets = tool({
  description: `Search for datasets on data.gov.il by keyword.
    Use this when the user asks about available data on a topic.
    Returns dataset names, descriptions, and resource IDs.
    Always search in Hebrew first, then English if no results.`,
  inputSchema: z.object({
    query: z.string().describe('Search keywords in Hebrew or English'),
    limit: z.number().optional().default(10).describe('Max results to return'),
  }),
  execute: async ({ query, limit }) => {
    const result = await datagovClient.searchDatasets(query, limit);
    return {
      datasets: result.results.map((d) => ({
        id: d.id,
        title: d.title,
        description: d.notes?.substring(0, 200),
        organization: d.organization?.title,
        resourceCount: d.resources?.length,
        resources: d.resources?.slice(0, 5).map((r) => ({
          id: r.id,
          name: r.name,
          format: r.format,
        })),
      })),
      total: result.count,
      source: 'data.gov.il',
    };
  },
});
