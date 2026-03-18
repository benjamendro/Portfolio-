import { z } from 'zod';
import { tool } from 'ai';
import { datagovClient } from '@/lib/api/datagov-client';

export const getDatasetSchema = tool({
  description: `Get the schema (field names and types) of a data.gov.il resource.
    Use this to understand the structure of a dataset before querying it.
    Returns field names, types, and total record count.`,
  inputSchema: z.object({
    resourceId: z.string().describe('The resource ID to get schema for'),
  }),
  execute: async ({ resourceId }) => {
    const result = await datagovClient.getDatasetSchema(resourceId);
    return {
      fields: result.fields.map((f) => ({
        name: f.id,
        type: f.type,
        label: f.info?.label,
      })),
      totalRecords: result.total,
      source: 'data.gov.il',
    };
  },
});
