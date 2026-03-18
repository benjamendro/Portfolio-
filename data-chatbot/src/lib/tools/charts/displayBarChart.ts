import { z } from 'zod';
import { tool } from 'ai';

export const displayBarChart = tool({
  description: `Display a bar chart to visualize categorical data.
    Use when comparing values across categories (e.g., population by city, budget by department).`,
  inputSchema: z.object({
    title: z.string().describe('Chart title in Hebrew'),
    data: z.array(z.record(z.string(), z.any())).describe('Array of data objects'),
    xKey: z.string().describe('Key for x-axis (category names)'),
    yKey: z.string().describe('Key for y-axis (values)'),
    hebrewLabels: z
      .record(z.string(), z.string())
      .optional()
      .describe('Map of English field names to Hebrew labels'),
  }),
  execute: async ({ title, data, xKey, yKey, hebrewLabels }) => {
    return {
      chartType: 'bar' as const,
      config: { title, data, xKey, yKey, hebrewLabels },
    };
  },
});
