import { z } from 'zod';
import { tool } from 'ai';

export const displayLineChart = tool({
  description: `Display a line chart to visualize trends over time.
    Use for time series data (e.g., CPI over months, population growth over years).`,
  inputSchema: z.object({
    title: z.string().describe('Chart title in Hebrew'),
    data: z.array(z.record(z.string(), z.any())).describe('Array of data objects'),
    xKey: z.string().describe('Key for x-axis (dates/time periods)'),
    yKeys: z.array(z.string()).describe('Keys for y-axis lines (one or more series)'),
    hebrewLabels: z
      .record(z.string(), z.string())
      .optional()
      .describe('Map of English field names to Hebrew labels'),
  }),
  execute: async ({ title, data, xKey, yKeys, hebrewLabels }) => {
    return {
      chartType: 'line' as const,
      config: { title, data, xKey, yKeys, hebrewLabels },
    };
  },
});
