import { fetchWithRetry } from './fetch-with-retry';
import type {
  CKANResponse,
  Dataset,
  DatasetSearchResult,
  DatastoreSearchResult,
  DatastoreField,
  Organization,
  Resource,
  ResourceSearchResult,
} from '@/types/datagov';

const BASE_URL = 'https://data.gov.il/api/3';
const MAX_DATASTORE_LIMIT = 32000;

async function ckanGet<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
  const url = new URL(`${BASE_URL}${endpoint}`);
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== '') {
      url.searchParams.set(key, value);
    }
  }

  const startTime = Date.now();
  const response = await fetchWithRetry(url.toString());
  const data: CKANResponse<T> = await response.json();
  const durationMs = Date.now() - startTime;

  if (!data.success) {
    throw new Error(`CKAN API error for ${endpoint}`);
  }

  console.log(`[data.gov.il] ${endpoint} - ${durationMs}ms`);
  return data.result;
}

/**
 * Search for datasets by keyword.
 */
export async function searchDatasets(
  query: string,
  rows: number = 10
): Promise<DatasetSearchResult> {
  return ckanGet<DatasetSearchResult>('/action/package_search', {
    q: query,
    rows: rows.toString(),
  });
}

/**
 * Get full details for a specific dataset.
 */
export async function getDatasetDetails(datasetId: string): Promise<Dataset> {
  return ckanGet<Dataset>('/action/package_show', { id: datasetId });
}

/**
 * Get the schema (field names and types) for a datastore resource.
 */
export async function getDatasetSchema(
  resourceId: string
): Promise<{ fields: DatastoreField[]; total: number }> {
  const result = await ckanGet<DatastoreSearchResult>('/action/datastore_search', {
    resource_id: resourceId,
    limit: '0',
  });
  return { fields: result.fields, total: result.total };
}

/**
 * Query records from a datastore resource.
 */
export async function queryDatastore(
  resourceId: string,
  options: {
    filters?: Record<string, string>;
    q?: string;
    sort?: string;
    limit?: number;
    offset?: number;
  } = {}
): Promise<DatastoreSearchResult> {
  const params: Record<string, string> = {
    resource_id: resourceId,
  };

  if (options.filters) {
    params.filters = JSON.stringify(options.filters);
  }
  if (options.q) {
    params.q = options.q;
  }
  if (options.sort) {
    params.sort = options.sort;
  }
  params.limit = Math.min(options.limit || 100, MAX_DATASTORE_LIMIT).toString();
  if (options.offset) {
    params.offset = options.offset.toString();
  }

  return ckanGet<DatastoreSearchResult>('/action/datastore_search', params);
}

/**
 * List all publishing organizations.
 */
export async function listOrganizations(): Promise<Organization[]> {
  return ckanGet<Organization[]>('/action/organization_list', {
    all_fields: 'true',
  });
}

/**
 * List all dataset groups/categories.
 */
export async function listGroups(): Promise<Array<{ id: string; name: string; title: string; description: string }>> {
  return ckanGet('/action/group_list', { all_fields: 'true' });
}

/**
 * Search for specific resources (data files).
 */
export async function searchResources(query: string): Promise<ResourceSearchResult> {
  return ckanGet<ResourceSearchResult>('/action/resource_search', {
    query: `name:${query}`,
  });
}

/**
 * Get details for a specific resource.
 */
export async function getResourceDetails(resourceId: string): Promise<Resource> {
  return ckanGet<Resource>('/action/resource_show', { id: resourceId });
}

/**
 * Generate a source URL for attribution.
 */
export function generateSourceUrl(datasetId: string): string {
  return `https://data.gov.il/dataset/${datasetId}`;
}

/**
 * Check API health status.
 */
export async function getApiStatus(): Promise<{ ok: boolean }> {
  try {
    await ckanGet('/action/status_show');
    return { ok: true };
  } catch {
    return { ok: false };
  }
}

export const datagovClient = {
  searchDatasets,
  getDatasetDetails,
  getDatasetSchema,
  queryDatastore,
  listOrganizations,
  listGroups,
  searchResources,
  getResourceDetails,
  generateSourceUrl,
  getApiStatus,
};
