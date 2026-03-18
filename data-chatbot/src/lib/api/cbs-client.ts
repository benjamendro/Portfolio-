import { fetchWithRetry } from './fetch-with-retry';
import type {
  CBSCatalogItem,
  CBSSeriesData,
  CBSLocality,
  CBSPriceIndex,
  CBSPriceChange,
  CBSCatalogResponse,
  CBSDataResponse,
} from '@/types/cbs';

const CATALOG_BASE = 'https://apis.cbs.gov.il/series/catalog';
const DATA_BASE = 'https://apis.cbs.gov.il/series/data';
const PRICE_BASE = 'https://apis.cbs.gov.il/series/price';

// Conservative delay between CBS requests (1s)
let lastRequestTime = 0;
async function rateLimitDelay(): Promise<void> {
  const now = Date.now();
  const elapsed = now - lastRequestTime;
  if (elapsed < 1000) {
    await new Promise((resolve) => setTimeout(resolve, 1000 - elapsed));
  }
  lastRequestTime = Date.now();
}

async function cbsGet<T>(url: string): Promise<T> {
  await rateLimitDelay();
  const startTime = Date.now();
  const response = await fetchWithRetry(url, {
    headers: { Accept: 'application/json' },
  });
  const data = await response.json();
  const durationMs = Date.now() - startTime;
  console.log(`[CBS] ${url} - ${durationMs}ms`);
  return data as T;
}

function mapCatalogItem(item: CBSCatalogResponse): CBSCatalogItem {
  return {
    id: item.ID,
    name: item.Name,
    nameEn: item.NameEn,
    path: item.Path,
    type: item.Subs || item.Series ? 'category' : 'series',
    children: [
      ...(item.Subs?.map(mapCatalogItem) || []),
      ...(item.Series?.map((s) => ({
        id: s.SeriesID,
        name: s.Name,
        nameEn: s.NameEn,
        path: `${item.Path}/${s.SeriesID}`,
        type: 'series' as const,
      })) || []),
    ],
  };
}

/**
 * Browse the CBS catalog at root or a specific path.
 */
export async function browseCatalog(
  path?: string
): Promise<CBSCatalogItem[]> {
  const url = path ? `${CATALOG_BASE}/${path}` : CATALOG_BASE;
  const data = await cbsGet<CBSCatalogResponse[] | CBSCatalogResponse>(url);
  const items = Array.isArray(data) ? data : [data];
  return items.map(mapCatalogItem);
}

/**
 * Browse a specific catalog path to drill into categories.
 */
export async function browseCatalogPath(
  path: string
): Promise<CBSCatalogItem[]> {
  return browseCatalog(path);
}

/**
 * Fetch time series data points.
 */
export async function getSeriesData(
  seriesId: string,
  startDate?: string,
  endDate?: string
): Promise<CBSSeriesData> {
  let url = `${DATA_BASE}/${seriesId}`;
  const params = new URLSearchParams();
  if (startDate) params.set('startDate', startDate);
  if (endDate) params.set('endDate', endDate);
  const qs = params.toString();
  if (qs) url += `?${qs}`;

  const data = await cbsGet<{
    SeriesID: string;
    Name: string;
    NameEn?: string;
    MeasureUnitName?: string;
    Frequency?: string;
    DataPoint?: CBSDataResponse['DataPoint'];
  }>(url);

  return {
    seriesId: data.SeriesID || seriesId,
    name: data.Name || '',
    nameEn: data.NameEn,
    unit: data.MeasureUnitName || '',
    frequency: data.Frequency || '',
    dataPoints: (data.DataPoint || []).map((dp) => ({
      date: dp.TimePeriod,
      value: dp.Value,
      note: dp.Note,
    })),
  };
}

/**
 * Search for localities in the CBS locality dictionary.
 */
export async function searchLocalities(
  query: string
): Promise<CBSLocality[]> {
  // CBS locality data is typically accessed via a specific dataset.
  // We search the catalog for locality-related series.
  const url = `https://apis.cbs.gov.il/series/catalog/searchByName?name=${encodeURIComponent(query)}`;
  try {
    const data = await cbsGet<Array<{
      ID: string;
      Name: string;
      NameEn?: string;
      District?: string;
      SubDistrict?: string;
      Population?: number;
      MunicipalStatus?: string;
    }>>(url);

    return data.map((item) => ({
      id: item.ID,
      name: item.Name,
      nameEn: item.NameEn,
      district: item.District || '',
      subDistrict: item.SubDistrict || '',
      population: item.Population,
      municipalStatus: item.MunicipalStatus,
    }));
  } catch {
    // Fallback: return empty array if the search endpoint is unavailable
    console.warn('[CBS] Locality search unavailable, returning empty results');
    return [];
  }
}

/**
 * Get CPI (Consumer Price Index) data.
 */
export async function getPriceIndex(
  category: string,
  startDate?: string,
  endDate?: string
): Promise<CBSPriceIndex[]> {
  let url = `${PRICE_BASE}/cpi`;
  const params = new URLSearchParams();
  params.set('category', category);
  if (startDate) params.set('startDate', startDate);
  if (endDate) params.set('endDate', endDate);
  url += `?${params.toString()}`;

  try {
    const data = await cbsGet<Array<{
      Category: string;
      CategoryEn?: string;
      Date: string;
      Value: number;
      BaseYear: string;
    }>>(url);

    return data.map((item) => ({
      category: item.Category,
      categoryEn: item.CategoryEn,
      date: item.Date,
      value: item.Value,
      baseYear: item.BaseYear,
    }));
  } catch {
    console.warn('[CBS] Price index endpoint unavailable');
    return [];
  }
}

/**
 * Calculate price change between two dates.
 */
export async function calculatePriceChange(
  baseDate: string,
  targetDate: string,
  category: string = 'general'
): Promise<CBSPriceChange> {
  const indices = await getPriceIndex(category, baseDate, targetDate);

  if (indices.length < 2) {
    throw new Error('Insufficient data to calculate price change');
  }

  const baseValue = indices[0].value;
  const targetValue = indices[indices.length - 1].value;
  const changePercent = ((targetValue - baseValue) / baseValue) * 100;

  return {
    category,
    baseDate,
    targetDate,
    baseValue,
    targetValue,
    changePercent,
  };
}

/**
 * Browse CPI price categories.
 */
export async function browsePriceCategories(): Promise<
  Array<{ id: string; name: string; nameEn?: string }>
> {
  try {
    const url = `${PRICE_BASE}/categories`;
    return await cbsGet(url);
  } catch {
    // Return common categories as fallback
    return [
      { id: 'general', name: 'מדד כללי', nameEn: 'General CPI' },
      { id: 'food', name: 'מזון', nameEn: 'Food' },
      { id: 'housing', name: 'דיור', nameEn: 'Housing' },
      { id: 'transport', name: 'תחבורה', nameEn: 'Transport' },
      { id: 'health', name: 'בריאות', nameEn: 'Health' },
      { id: 'education', name: 'חינוך', nameEn: 'Education' },
      { id: 'clothing', name: 'הלבשה', nameEn: 'Clothing' },
    ];
  }
}

/**
 * Generate a CBS source URL for attribution.
 */
export function generateCbsSourceUrl(seriesId: string): string {
  return `https://www.cbs.gov.il/he/subjects/Pages/default.aspx?series=${seriesId}`;
}

export const cbsClient = {
  browseCatalog,
  browseCatalogPath,
  getSeriesData,
  searchLocalities,
  getPriceIndex,
  calculatePriceChange,
  browsePriceCategories,
  generateCbsSourceUrl,
};
