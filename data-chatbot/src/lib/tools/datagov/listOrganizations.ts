import { z } from 'zod';
import { tool } from 'ai';
import { datagovClient } from '@/lib/api/datagov-client';

export const listOrganizations = tool({
  description: `List all organizations that publish data on data.gov.il.
    Use this when the user asks about which government bodies publish open data.`,
  inputSchema: z.object({}),
  execute: async () => {
    const orgs = await datagovClient.listOrganizations();
    return {
      organizations: orgs.map((o) => ({
        id: o.id,
        name: o.name,
        title: o.title,
        description: o.description?.substring(0, 150),
      })),
      total: orgs.length,
      source: 'data.gov.il',
    };
  },
});
