import { z } from 'zod';
import { tool } from 'ai';

export const suggestFollowUps = tool({
  description: `Generate 3 follow-up question suggestions based on the current answer.
    Always call this at the end of every response to help the user explore further.`,
  inputSchema: z.object({
    suggestions: z
      .array(z.string())
      .length(3)
      .describe('3 follow-up questions in Hebrew'),
  }),
  execute: async ({ suggestions }) => {
    return { followUps: suggestions };
  },
});

export const displayPieChart = tool({
  description: `Display a pie chart to visualize proportional data.
    Use when showing parts of a whole (e.g., budget allocation, population distribution).`,
  inputSchema: z.object({
    title: z.string().describe('Chart title in Hebrew'),
    data: z.array(z.record(z.string(), z.any())).describe('Array of data objects'),
    nameKey: z.string().describe('Key for slice names'),
    valueKey: z.string().describe('Key for slice values'),
    hebrewLabels: z
      .record(z.string(), z.string())
      .optional()
      .describe('Map of English field names to Hebrew labels'),
  }),
  execute: async ({ title, data, nameKey, valueKey, hebrewLabels }) => {
    return {
      chartType: 'pie' as const,
      config: { title, data, nameKey, valueKey, hebrewLabels },
    };
  },
});

export const explainDataSource = tool({
  description: `Explain where the data came from and its limitations.
    Use when the user asks about data reliability or methodology.`,
  inputSchema: z.object({
    source: z.string().describe('Data source name'),
    description: z.string().describe('Explanation of data source in Hebrew'),
    limitations: z.array(z.string()).describe('Known limitations in Hebrew'),
    lastUpdated: z.string().optional().describe('When the data was last updated'),
  }),
  execute: async ({ source, description, limitations, lastUpdated }) => {
    return { source, description, limitations, lastUpdated };
  },
});
