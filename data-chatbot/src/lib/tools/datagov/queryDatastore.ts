import { z } from 'zod';
import { tool } from 'ai';
import { datagovClient } from '@/lib/api/datagov-client';

export const queryDatastore = tool({
  description: `Query actual data records from a data.gov.il resource.
    Use this after finding a dataset and resource ID via searchDatasets or getDatasetSchema.
    Supports filtering, sorting, full-text search, and pagination.`,
  inputSchema: z.object({
    resourceId: z.string().describe('The resource ID to query'),
    filters: z
      .record(z.string(), z.string())
      .optional()
      .describe('Key-value filters to apply (field: value)'),
    q: z.string().optional().describe('Full-text search within the resource'),
    sort: z.string().optional().describe('Sort field and direction, e.g. "year desc"'),
    limit: z.number().optional().default(100).describe('Max records to return (max 32000)'),
    offset: z.number().optional().default(0).describe('Offset for pagination'),
  }),
  execute: async ({ resourceId, filters, q, sort, limit, offset }) => {
    const result = await datagovClient.queryDatastore(resourceId, {
      filters,
      q,
      sort,
      limit,
      offset,
    });
    return {
      records: result.records,
      total: result.total,
      fields: result.fields.map((f) => ({ name: f.id, type: f.type })),
      returned: result.records.length,
      source: 'data.gov.il',
    };
  },
});
