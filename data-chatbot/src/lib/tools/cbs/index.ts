import { z } from 'zod';
import { tool } from 'ai';
import { cbsClient } from '@/lib/api/cbs-client';

export const browseCatalog = tool({
  description: `Browse the CBS (Central Bureau of Statistics) catalog at root level.
    Use this to discover what statistical data is available from CBS.`,
  inputSchema: z.object({}),
  execute: async () => {
    const items = await cbsClient.browseCatalog();
    return {
      categories: items.map((i) => ({
        id: i.id,
        name: i.name,
        nameEn: i.nameEn,
        path: i.path,
        type: i.type,
        childCount: i.children?.length || 0,
      })),
      source: 'cbs',
    };
  },
});

export const browseCatalogPath = tool({
  description: `Browse a specific path in the CBS catalog to drill into sub-categories.
    Use after browseCatalog to explore deeper into a topic.`,
  inputSchema: z.object({
    path: z.string().describe('The catalog path to browse (e.g., "2" for demographics)'),
  }),
  execute: async ({ path }) => {
    const items = await cbsClient.browseCatalogPath(path);
    return {
      categories: items.map((i) => ({
        id: i.id,
        name: i.name,
        nameEn: i.nameEn,
        path: i.path,
        type: i.type,
        childCount: i.children?.length || 0,
      })),
      source: 'cbs',
    };
  },
});

export const getSeriesData = tool({
  description: `Fetch time series data from CBS.
    Use this to get actual data points for a specific statistical series.
    Returns timestamped values that can be charted.`,
  inputSchema: z.object({
    seriesId: z.string().describe('The CBS series ID'),
    startDate: z.string().optional().describe('Start date (YYYY-MM or YYYY)'),
    endDate: z.string().optional().describe('End date (YYYY-MM or YYYY)'),
  }),
  execute: async ({ seriesId, startDate, endDate }) => {
    const data = await cbsClient.getSeriesData(seriesId, startDate, endDate);
    return {
      seriesId: data.seriesId,
      name: data.name,
      unit: data.unit,
      frequency: data.frequency,
      dataPoints: data.dataPoints,
      count: data.dataPoints.length,
      source: 'cbs',
    };
  },
});

export const searchLocalities = tool({
  description: `Search for Israeli localities (cities, towns, settlements) in the CBS dictionary.
    Use this for location-based queries — find locality IDs, population, district info.`,
  inputSchema: z.object({
    query: z.string().describe('Locality name in Hebrew or English'),
  }),
  execute: async ({ query }) => {
    const localities = await cbsClient.searchLocalities(query);
    return {
      localities: localities.map((l) => ({
        id: l.id,
        name: l.name,
        nameEn: l.nameEn,
        district: l.district,
        population: l.population,
        municipalStatus: l.municipalStatus,
      })),
      total: localities.length,
      source: 'cbs',
    };
  },
});

export const getPriceIndex = tool({
  description: `Get Consumer Price Index (CPI) data from CBS.
    Use for questions about inflation, cost of living, price changes.`,
  inputSchema: z.object({
    category: z.string().describe('Price category (e.g., "general", "food", "housing")'),
    startDate: z.string().optional().describe('Start date (YYYY-MM)'),
    endDate: z.string().optional().describe('End date (YYYY-MM)'),
  }),
  execute: async ({ category, startDate, endDate }) => {
    const indices = await cbsClient.getPriceIndex(category, startDate, endDate);
    return {
      category,
      indices,
      count: indices.length,
      source: 'cbs',
    };
  },
});

export const calculatePriceChange = tool({
  description: `Calculate the price change (inflation) between two dates.
    Use when users ask "how much have prices changed" or similar.`,
  inputSchema: z.object({
    baseDate: z.string().describe('Start date (YYYY-MM)'),
    targetDate: z.string().describe('End date (YYYY-MM)'),
    category: z.string().optional().default('general').describe('Price category'),
  }),
  execute: async ({ baseDate, targetDate, category }) => {
    const change = await cbsClient.calculatePriceChange(baseDate, targetDate, category);
    return {
      ...change,
      source: 'cbs',
    };
  },
});

export const browsePriceCategories = tool({
  description: `List available CPI price categories from CBS.
    Use to show users what price categories they can query about.`,
  inputSchema: z.object({}),
  execute: async () => {
    const categories = await cbsClient.browsePriceCategories();
    return {
      categories,
      source: 'cbs',
    };
  },
});

export const generateCbsSourceUrl = tool({
  description: `Generate a source attribution URL for CBS data.
    Always call this to provide the user a link to the original CBS data.`,
  inputSchema: z.object({
    seriesId: z.string().describe('The CBS series ID'),
    seriesName: z.string().optional().describe('Display name of the series'),
  }),
  execute: async ({ seriesId, seriesName }) => {
    return {
      url: cbsClient.generateCbsSourceUrl(seriesId),
      name: seriesName || seriesId,
      provider: 'cbs',
    };
  },
});
