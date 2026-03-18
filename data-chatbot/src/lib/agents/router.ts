import { streamText, stepCountIs, type ModelMessage } from 'ai';
import { openai } from '@ai-sdk/openai';
import {
  searchDatasets,
  queryDatastore,
  getDatasetSchema,
  listOrganizations,
  getDatasetDetails,
  listGroups,
  searchResources,
  generateSourceUrl,
  getApiStatus,
} from '@/lib/tools/datagov';
import {
  browseCatalog,
  browseCatalogPath,
  getSeriesData,
  searchLocalities,
  getPriceIndex,
  calculatePriceChange,
  browsePriceCategories,
  generateCbsSourceUrl,
} from '@/lib/tools/cbs';
import { displayBarChart } from '@/lib/tools/charts/displayBarChart';
import { displayLineChart } from '@/lib/tools/charts/displayLineChart';
import {
  suggestFollowUps,
  displayPieChart,
  explainDataSource,
} from '@/lib/tools/charts/suggestFollowUps';

const SYSTEM_PROMPT = `You are a data assistant for the Eastern Galilee Knowledge Center.
You answer questions about Israeli public data using live API calls.

RULES:
- Always respond in Hebrew.
- Every factual claim MUST come from an API call. Never make up data.
- When you find data, present it clearly with numbers and context.
- If the data supports a chart, call the appropriate chart tool.
- Always cite your source (data.gov.il or CBS) with the specific dataset/series name.
- If you cannot find data to answer the question, say so honestly.
- For cost-of-living questions, use CBS price index tools.
- For demographic/geographic questions, use CBS locality search first, then data.gov.il.
- For general dataset discovery, search data.gov.il first.
- When comparing regions or cities, always normalize per-capita or by rate.
- If a query is ambiguous, ask a clarifying question before searching.

TOOL CALLING STRATEGY:
1. Start with a search/browse to find the right dataset or series.
2. Get the schema to understand available fields.
3. Query the actual data with appropriate filters.
4. If results are visual, call a chart tool.
5. Always call suggestFollowUps at the end.
6. Always call generateSourceUrl or generateCbsSourceUrl to provide attribution.

HEBREW FORMATTING:
- Numbers: use Western numerals (1,234.56)
- Currency: ₪ before the number
- Dates: DD/MM/YYYY
- Percentages: 15.3%
- Column names from APIs may be in English — translate them in your response.`;

export const allTools = {
  // data.gov.il tools
  searchDatasets,
  queryDatastore,
  getDatasetSchema,
  getDatasetDetails,
  listOrganizations,
  listGroups,
  searchResources,
  generateSourceUrl,
  getApiStatus,
  // CBS tools
  browseCatalog,
  browseCatalogPath,
  getSeriesData,
  searchLocalities,
  getPriceIndex,
  calculatePriceChange,
  browsePriceCategories,
  generateCbsSourceUrl,
  // Chart tools
  displayBarChart,
  displayLineChart,
  displayPieChart,
  // Meta tools
  suggestFollowUps,
  explainDataSource,
};

export async function handleChat(messages: ModelMessage[]) {
  const result = streamText({
    model: openai('gpt-4o'),
    system: SYSTEM_PROMPT,
    messages,
    tools: allTools,
    stopWhen: stepCountIs(10),
  });

  return result;
}
