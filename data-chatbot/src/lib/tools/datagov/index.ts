export { searchDatasets } from './searchDatasets';
export { queryDatastore } from './queryDatastore';
export { getDatasetSchema } from './getDatasetSchema';
export { listOrganizations } from './listOrganizations';

import { z } from 'zod';
import { tool } from 'ai';
import { datagovClient } from '@/lib/api/datagov-client';

export const getDatasetDetails = tool({
  description: `Get full details for a specific dataset on data.gov.il, including all resources.`,
  inputSchema: z.object({
    datasetId: z.string().describe('The dataset ID or name'),
  }),
  execute: async ({ datasetId }) => {
    const dataset = await datagovClient.getDatasetDetails(datasetId);
    return {
      id: dataset.id,
      title: dataset.title,
      description: dataset.notes,
      organization: dataset.organization?.title,
      resources: dataset.resources.map((r) => ({
        id: r.id,
        name: r.name,
        format: r.format,
        description: r.description,
      })),
      tags: dataset.tags.map((t) => t.display_name),
      modified: dataset.metadata_modified,
      source: 'data.gov.il',
    };
  },
});

export const listGroups = tool({
  description: `List all dataset categories/groups on data.gov.il.
    Use this to help users browse available data by topic.`,
  inputSchema: z.object({}),
  execute: async () => {
    const groups = await datagovClient.listGroups();
    return {
      groups: groups.map((g) => ({
        id: g.id,
        name: g.name,
        title: g.title,
        description: g.description?.substring(0, 150),
      })),
      total: groups.length,
      source: 'data.gov.il',
    };
  },
});

export const searchResources = tool({
  description: `Search for specific data resources (files) on data.gov.il.`,
  inputSchema: z.object({
    query: z.string().describe('Search query for resource names'),
  }),
  execute: async ({ query }) => {
    const result = await datagovClient.searchResources(query);
    return {
      resources: result.results.map((r) => ({
        id: r.id,
        name: r.name,
        format: r.format,
        description: r.description,
      })),
      total: result.count,
      source: 'data.gov.il',
    };
  },
});

export const generateSourceUrl = tool({
  description: `Generate a source attribution URL for a data.gov.il dataset.
    Always call this to provide the user a link to the original data source.`,
  inputSchema: z.object({
    datasetId: z.string().describe('The dataset ID'),
    datasetName: z.string().optional().describe('Display name of the dataset'),
  }),
  execute: async ({ datasetId, datasetName }) => {
    return {
      url: datagovClient.generateSourceUrl(datasetId),
      name: datasetName || datasetId,
      provider: 'data.gov.il',
    };
  },
});

export const getApiStatus = tool({
  description: `Check if the data.gov.il API is currently available.`,
  inputSchema: z.object({}),
  execute: async () => {
    return await datagovClient.getApiStatus();
  },
});
